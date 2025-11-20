import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Ecriture } from '../ecritures/ecriture.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Journal } from '../journaux/journal.entity';
import { Exercice } from '../exercices/exercice.entity';
import { ComptesService } from '../comptes/comptes.service';

interface FECLine {
  JournalCode: string;
  JournalLib: string;
  EcritureNum: string;
  EcritureDate: string;
  CompteNum: string;
  CompteLib: string;
  CompAuxNum: string;
  CompAuxLib: string;
  PieceRef: string;
  PieceDate: string;
  EcritureLib: string;
  Debit: string;
  Credit: string;
  EcritureLet: string;
  DateLet: string;
  ValidDate: string;
  Montantdevise: string;
  Idevise: string;
  DateEcheance: string;
  SectionCode: string;
  SectionNom: string;
  Reference: string;
}

@Injectable()
export class FECService {
  constructor(
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
    @InjectRepository(LigneEcriture)
    private ligneRepository: Repository<LigneEcriture>,
    @InjectRepository(Journal)
    private journalRepository: Repository<Journal>,
    @InjectRepository(Exercice)
    private exerciceRepository: Repository<Exercice>,
    private comptesService: ComptesService,
  ) {}

  private fixEncoding(text: string): string {
    // Corriger les caractères mal encodés (ISO-8859-1/Windows-1252 lu comme UTF-8)
    const replacements: { [key: string]: string } = {
      'Ã©': 'é',
      'Ã¨': 'è',
      'Ã ': 'à',
      'Ã´': 'ô',
      'Ã®': 'î',
      'Ã§': 'ç',
      'Ã¹': 'ù',
      'Ã»': 'û',
      'Ã¢': 'â',
      'Ãª': 'ê',
      'Ã«': 'ë',
      'Ã¯': 'ï',
      'Ã¼': 'ü',
      'Ã‰': 'É',
      'Ã€': 'À',
      'Ã‡': 'Ç',
      '�': 'é', // Fallback pour le caractère de remplacement
    };

    let result = text;
    for (const [bad, good] of Object.entries(replacements)) {
      result = result.replace(new RegExp(bad, 'g'), good);
    }
    return result;
  }

  private parseFrenchDecimal(value: string): number {
    if (!value || value === '') return 0;
    // Remplacer virgule par point et convertir
    return parseFloat(value.replace(',', '.'));
  }

  private parseFECDate(dateStr: string): Date {
    // Format: YYYYMMDD
    if (!dateStr || dateStr.length !== 8) {
      throw new Error(`Invalid FEC date format: ${dateStr}`);
    }
    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);
    return new Date(`${year}-${month}-${day}`);
  }

  private parseFECContent(content: string): FECLine[] {
    const lines = content.split('\n').filter(line => line.trim() !== '');
    const fecLines: FECLine[] = [];

    // Ignorer la première ligne (header)
    for (let i = 1; i < lines.length; i++) {
      const parts = lines[i].split('\t');
      if (parts.length < 13) continue; // Ligne invalide

      fecLines.push({
        JournalCode: parts[0] || '',
        JournalLib: this.fixEncoding(parts[1] || ''),
        EcritureNum: parts[2] || '',
        EcritureDate: parts[3] || '',
        CompteNum: parts[4] || '',
        CompteLib: this.fixEncoding(parts[5] || ''),
        CompAuxNum: parts[6] || '',
        CompAuxLib: this.fixEncoding(parts[7] || ''),
        PieceRef: parts[8] || '',
        PieceDate: parts[9] || '',
        EcritureLib: this.fixEncoding(parts[10] || ''),
        Debit: parts[11] || '0',
        Credit: parts[12] || '0',
        EcritureLet: parts[13] || '',
        DateLet: parts[14] || '',
        ValidDate: parts[15] || '',
        Montantdevise: parts[16] || '',
        Idevise: parts[17] || '',
        DateEcheance: parts[18] || '',
        SectionCode: parts[19] || '',
        SectionNom: parts[20] || '',
        Reference: parts[21] || '',
      });
    }

    return fecLines;
  }

  async importFEC(entrepriseId: number, exerciceId: number, fileContent: string): Promise<{
    imported: number;
    errors: string[];
  }> {
    const errors: string[] = [];
    let imported = 0;

    try {
      // Parser le contenu FEC
      const fecLines = this.parseFECContent(fileContent);

      // Grouper les lignes par journal + pièce + date
      // (car EcritureNum peut être 0 pour toutes les lignes)
      const ecrituresMap = new Map<string, FECLine[]>();
      for (const line of fecLines) {
        const key = `${line.JournalCode}-${line.PieceRef}-${line.EcritureDate}`;
        if (!ecrituresMap.has(key)) {
          ecrituresMap.set(key, []);
        }
        ecrituresMap.get(key)!.push(line);
      }

      // Vérifier l'exercice
      const exercice = await this.exerciceRepository.findOne({
        where: { id: exerciceId },
      });

      if (!exercice) {
        throw new Error(`Exercice ${exerciceId} introuvable`);
      }

      // Détecter l'année depuis les données FEC et valider
      if (fecLines.length > 0 && fecLines[0].EcritureDate) {
        try {
          const firstDate = this.parseFECDate(fecLines[0].EcritureDate);
          const yearFromFEC = firstDate.getFullYear();

          // Vérifier que l'année du FEC correspond à l'exercice sélectionné
          if (yearFromFEC !== exercice.annee) {
            throw new Error(
              `Les écritures du fichier FEC sont de l'année ${yearFromFEC} mais l'exercice sélectionné est ${exercice.annee}. ` +
              `Veuillez sélectionner l'exercice ${yearFromFEC} ou créer un nouvel exercice pour cette année.`
            );
          }
        } catch (e) {
          if (e.message.includes('exercice sélectionné')) {
            throw e; // Relancer l'erreur de validation
          }
          // Ignorer les erreurs de parsing de date
        }
      }

      // Importer chaque écriture
      for (const [key, lignes] of ecrituresMap) {
        try {
          const firstLigne = lignes[0];

          // Trouver ou créer le journal
          let journal = await this.journalRepository.findOne({
            where: { code: firstLigne.JournalCode, entreprise_id: entrepriseId },
          });

          if (!journal) {
            journal = this.journalRepository.create({
              entreprise_id: entrepriseId,
              code: firstLigne.JournalCode,
              libelle: firstLigne.JournalLib || firstLigne.JournalCode,
              actif: true,
            });
            journal = await this.journalRepository.save(journal);
          }

          // Créer ou récupérer les comptes
          for (const ligne of lignes) {
            await this.comptesService.findOrCreate(
              entrepriseId,
              ligne.CompteNum,
              ligne.CompteLib || ligne.CompteNum,
            );
          }

          // Calculer les totaux
          let totalDebit = lignes.reduce((sum, l) => sum + this.parseFrenchDecimal(l.Debit), 0);
          let totalCredit = lignes.reduce((sum, l) => sum + this.parseFrenchDecimal(l.Credit), 0);

          // Auto-équilibrage pour les journaux de banque (BQ, etc.)
          // Si déséquilibré, ajouter une contrepartie sur le compte 512 (Banque)
          const difference = totalDebit - totalCredit;
          if (Math.abs(difference) > 0.01) {
            // Déterminer le compte de contrepartie selon le journal
            let compteContrepartie = '512'; // Banque par défaut
            let libelleContrepartie = 'Banque';

            if (firstLigne.JournalCode === 'BQ') {
              compteContrepartie = '512';
              libelleContrepartie = 'Banque';
            } else if (firstLigne.JournalCode === 'CA') {
              compteContrepartie = '530';
              libelleContrepartie = 'Caisse';
            }

            // Créer le compte de contrepartie si nécessaire
            await this.comptesService.findOrCreate(
              entrepriseId,
              compteContrepartie,
              libelleContrepartie,
            );

            // Ajouter la ligne de contrepartie
            const ligneContrepartie: FECLine = {
              ...firstLigne,
              CompteNum: compteContrepartie,
              CompteLib: libelleContrepartie,
              Debit: difference < 0 ? Math.abs(difference).toFixed(2).replace('.', ',') : '0,00',
              Credit: difference > 0 ? difference.toFixed(2).replace('.', ',') : '0,00',
            };
            lignes.push(ligneContrepartie);

            // Recalculer les totaux
            totalDebit = lignes.reduce((sum, l) => sum + this.parseFrenchDecimal(l.Debit), 0);
            totalCredit = lignes.reduce((sum, l) => sum + this.parseFrenchDecimal(l.Credit), 0);
          }

          // Vérifier l'équilibre final (tolérance de 0.01)
          if (Math.abs(totalDebit - totalCredit) > 0.01) {
            errors.push(`Écriture ${key} non équilibrée: Débit=${totalDebit}, Crédit=${totalCredit}`);
            continue;
          }

          // Créer l'écriture
          const ecriture = this.ecritureRepository.create({
            journal_id: journal.id,
            exercice_id: exerciceId,
            date_ecriture: this.parseFECDate(firstLigne.EcritureDate),
            numero_piece: firstLigne.PieceRef || firstLigne.EcritureNum,
            libelle: firstLigne.EcritureLib || firstLigne.CompAuxLib || 'Import FEC',
            lignes: lignes.map(ligne =>
              this.ligneRepository.create({
                numero_compte: ligne.CompteNum,
                libelle_compte: ligne.CompteLib || ligne.CompteNum,
                debit: this.parseFrenchDecimal(ligne.Debit),
                credit: this.parseFrenchDecimal(ligne.Credit),
              })
            ),
          });

          await this.ecritureRepository.save(ecriture);
          imported++;
        } catch (err) {
          errors.push(`Erreur pour écriture ${key}: ${err.message}`);
        }
      }

      return { imported, errors };
    } catch (err) {
      throw new Error(`Erreur lors de l'import FEC: ${err.message}`);
    }
  }
}
