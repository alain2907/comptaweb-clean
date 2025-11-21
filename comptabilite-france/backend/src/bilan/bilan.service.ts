import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BilanMapping } from './bilan-mapping.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';

export interface LigneBilan {
  section: string;
  ligne_libelle: string;
  code_poste: string;
  niveau: number;
  montant_n: number;
  montant_n_1?: number;
  ordre_affichage: number;
}

export interface ResultatBilan {
  actif: LigneBilan[];
  passif: LigneBilan[];
  total_actif: number;
  total_passif: number;
  equilibre: boolean;
}

export interface DetailCompte {
  numero_compte: string;
  libelle: string;
  solde: number;
}

export interface DetailLigneBilan {
  ligne_libelle: string;
  code_poste: string;
  comptes: DetailCompte[];
  total: number;
  compte_debut: string | null;
  compte_fin: string | null;
  comptes_specifiques: string | null;
}

@Injectable()
export class BilanService {
  constructor(
    @InjectRepository(BilanMapping)
    private bilanMappingRepository: Repository<BilanMapping>,
    @InjectRepository(LigneEcriture)
    private ligneEcritureRepository: Repository<LigneEcriture>,
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
  ) {}

  async calculerBilan(params: {
    entreprise_id: number;
    exercice_id: number;
    date_cloture: string;
    comparatif?: boolean;
    exercice_id_n_1?: number;
    date_cloture_n_1?: string;
  }): Promise<ResultatBilan> {
    const {
      entreprise_id,
      exercice_id,
      date_cloture,
      comparatif,
      exercice_id_n_1,
      date_cloture_n_1,
    } = params;

    // Récupérer le mapping du bilan
    const mappings = await this.bilanMappingRepository.find({
      where: { actif: true },
      order: { ordre_affichage: 'ASC' },
    });

    // Calculer la balance pour l'année N
    const balanceN = await this.calculerBalanceParCompte(
      entreprise_id,
      exercice_id,
      date_cloture,
    );

    // Calculer la balance pour l'année N-1 si comparatif
    let balanceN1: Map<string, number> | undefined;
    if (comparatif && exercice_id_n_1 && date_cloture_n_1) {
      balanceN1 = await this.calculerBalanceParCompte(
        entreprise_id,
        exercice_id_n_1,
        date_cloture_n_1,
      );
    }

    // Construire les lignes du bilan
    const lignes: LigneBilan[] = [];

    for (const mapping of mappings) {
      const montant_n = this.calculerMontantLigne(mapping, balanceN, mappings);
      const montant_n_1 = balanceN1
        ? this.calculerMontantLigne(mapping, balanceN1, mappings)
        : undefined;

      lignes.push({
        section: mapping.section,
        ligne_libelle: mapping.ligne_libelle,
        code_poste: mapping.code_poste || '',
        niveau: mapping.niveau,
        montant_n,
        montant_n_1,
        ordre_affichage: mapping.ordre_affichage,
      });
    }

    // Séparer actif et passif
    const actif = lignes.filter((l) => l.section === 'ACTIF');
    const passif = lignes.filter((l) => l.section === 'PASSIF');

    // Calculer les totaux (uniquement les lignes de niveau 1 ou 2 qui sont des totaux)
    const total_actif = actif
      .filter((l) => l.niveau === 3) // Sommer uniquement les lignes détaillées
      .reduce((sum, l) => sum + l.montant_n, 0);

    const total_passif = passif
      .filter((l) => l.niveau === 3)
      .reduce((sum, l) => sum + l.montant_n, 0);

    const equilibre = Math.abs(total_actif - total_passif) < 0.01;

    return {
      actif,
      passif,
      total_actif,
      total_passif,
      equilibre,
    };
  }

  private async calculerBalanceParCompte(
    entreprise_id: number,
    exercice_id: number,
    date_cloture: string,
  ): Promise<Map<string, number>> {
    // Récupérer toutes les lignes d'écriture jusqu'à la date de clôture
    const lignes = await this.ligneEcritureRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .innerJoin('ecriture.exercice', 'exercice')
      .where('exercice.entreprise_id = :entreprise_id', { entreprise_id })
      .andWhere('ecriture.exercice_id = :exercice_id', { exercice_id })
      .andWhere('ecriture.date_ecriture <= :date_cloture', { date_cloture })
      .getMany();

    // Calculer le solde par compte
    const balance = new Map<string, number>();

    for (const ligne of lignes) {
      const solde = balance.get(ligne.numero_compte) || 0;
      balance.set(
        ligne.numero_compte,
        solde + Number(ligne.debit) - Number(ligne.credit),
      );
    }

    return balance;
  }

  private calculerMontantLigne(
    mapping: BilanMapping,
    balance: Map<string, number>,
    allMappings?: BilanMapping[],
  ): number {
    // Cas spécial : Résultat de l'exercice = Produits (classe 7) - Charges (classe 6)
    if (mapping.comptes_specifiques) {
      try {
        const comptesSpec = JSON.parse(mapping.comptes_specifiques);

        if (comptesSpec?.type === 'resultat_exercice') {
          let produits = 0;
          let charges = 0;

          for (const [compte, solde] of balance.entries()) {
            if (compte.startsWith('7')) {
              // Classe 7 : Produits (normalement créditeurs = négatifs en compta)
              produits += Math.abs(solde < 0 ? solde : 0);
            } else if (compte.startsWith('6')) {
              // Classe 6 : Charges (normalement débiteurs = positifs en compta)
              charges += solde > 0 ? solde : 0;
            }
          }

          const resultat = produits - charges;
          // Si résultat positif (bénéfice), il va au passif
          // Si résultat négatif (perte), il va à l'actif (mais en valeur absolue négative pour équilibrer)
          return mapping.section === 'PASSIF'
            ? (resultat > 0 ? resultat : 0)  // Bénéfice au passif
            : (resultat < 0 ? resultat : 0); // Perte à l'actif (montant négatif)
        }

        // Cas spécial : Somme de lignes (pour les totaux/sous-totaux)
        if (comptesSpec?.type === 'somme_lignes' && Array.isArray(comptesSpec?.codes) && allMappings) {
          let somme = 0;
          for (const code of comptesSpec.codes) {
            const ligneMapping = allMappings.find(m => m.code_cerfa === code || m.code_poste === code);
            if (ligneMapping) {
              somme += this.calculerMontantLigne(ligneMapping, balance, allMappings);
            }
          }
          return somme;
        }

        // Cas spécial : Différence de lignes (pour le net = brut - amortissements)
        if (comptesSpec?.type === 'difference_lignes' && comptesSpec?.base && comptesSpec?.soustrait && allMappings) {
          const baseMapping = allMappings.find(m => m.code_cerfa === comptesSpec.base || m.code_poste === comptesSpec.base);
          const soustraitMapping = allMappings.find(m => m.code_cerfa === comptesSpec.soustrait || m.code_poste === comptesSpec.soustrait);

          const baseValue = baseMapping ? this.calculerMontantLigne(baseMapping, balance, allMappings) : 0;
          const soustraitValue = soustraitMapping ? this.calculerMontantLigne(soustraitMapping, balance, allMappings) : 0;

          // Utiliser la valeur absolue de soustraitValue car les comptes d'amortissement sont négatifs
          // Ex: CO = 10000, BK = -300, alors 1A = 10000 - Math.abs(-300) = 9700
          const result = baseValue - Math.abs(soustraitValue);

          console.log(`[DIFFERENCE] ${mapping.code_cerfa}: ${comptesSpec.base}(${baseValue}) - |${comptesSpec.soustrait}|(${Math.abs(soustraitValue)}) = ${result}`);

          return result;
        }
      } catch (e) {
        // Ignore parsing errors
      }
    }

    let montant = 0;

    // Parcourir la balance et additionner les comptes correspondants
    for (const [compte, solde] of balance.entries()) {
      let correspondance = false;

      // Vérifier la plage de comptes
      if (mapping.compte_debut && mapping.compte_fin) {
        // Si compte_debut == compte_fin, chercher par préfixe
        if (mapping.compte_debut === mapping.compte_fin) {
          if (compte.startsWith(mapping.compte_debut)) {
            correspondance = true;
          }
        } else {
          // Sinon, utiliser la plage >= et <=
          if (
            compte >= mapping.compte_debut &&
            compte <= mapping.compte_fin
          ) {
            correspondance = true;
          }
        }
      }

      // Vérifier les comptes spécifiques
      if (mapping.comptes_specifiques) {
        try {
          const comptesSpec = JSON.parse(mapping.comptes_specifiques);
          if (Array.isArray(comptesSpec) && comptesSpec.includes(compte)) {
            correspondance = true;
          }
        } catch (e) {
          // Ignore parsing errors
        }
      }

      if (correspondance) {
        // Pour l'actif, on prend les soldes débiteurs (positifs)
        // Pour le passif, on prend les soldes créditeurs (négatifs) en valeur absolue
        if (mapping.section === 'ACTIF') {
          // Les comptes 28 (amortissements), 29, 39, 49 (dépréciations) sont soustractifs
          const estCompteDeductif = compte.startsWith('28') || compte.startsWith('29') ||
                                     compte.startsWith('39') || compte.startsWith('49');

          if (estCompteDeductif) {
            // Pour les comptes déductifs, on prend les soldes créditeurs (négatifs) en valeur négative
            montant += solde < 0 ? solde : 0;
          } else {
            // Pour les comptes normaux d'actif, on prend les soldes débiteurs (positifs)
            montant += solde > 0 ? solde : 0;
          }
        } else if (mapping.section === 'PASSIF') {
          montant += solde < 0 ? Math.abs(solde) : 0;
        }
      }
    }

    // Vérifier s'il faut inverser le signe pour l'affichage (lignes d'amortissement)
    if (mapping.comptes_specifiques) {
      try {
        const comptesSpec = JSON.parse(mapping.comptes_specifiques);
        if (comptesSpec?.inverser_signe) {
          console.log(`[INVERSER SIGNE] ${mapping.code_poste}: ${montant} → ${-montant}`);
          montant = -montant;
        }
      } catch (e) {
        // Ignore parsing errors
      }
    }

    return montant;
  }

  /**
   * Obtenir le détail des comptes pour une ligne spécifique du bilan
   */
  async getDetailLigne(params: {
    code_poste: string;
    entreprise_id: number;
    exercice_id: number;
    date_cloture: string;
  }): Promise<DetailLigneBilan> {
    // Récupérer le mapping de la ligne
    const mapping = await this.bilanMappingRepository.findOne({
      where: { code_poste: params.code_poste },
    });

    if (!mapping) {
      throw new Error(`Ligne bilan non trouvée: ${params.code_poste}`);
    }

    // Récupérer les comptes du plan comptable
    const comptesRepository = this.ligneEcritureRepository.manager.getRepository('comptes');
    const pcgRepository = this.ligneEcritureRepository.manager.getRepository('pcg_reference');

    let comptesFromPlan: any[] = [];

    // Récupérer les comptes selon la plage ou les comptes spécifiques
    if (mapping.comptes_specifiques) {
      try {
        const comptesSpec = JSON.parse(mapping.comptes_specifiques);

        // Cas spécial : Résultat de l'exercice
        if (comptesSpec?.type === 'resultat_exercice') {
          // Récupérer tous les comptes des classes 6 et 7
          comptesFromPlan = await comptesRepository
            .createQueryBuilder('compte')
            .where('(compte.numero_compte LIKE :classe6 OR compte.numero_compte LIKE :classe7)', {
              classe6: '6%',
              classe7: '7%',
            })
            .andWhere('compte.entreprise_id = :entrepriseId', { entrepriseId: params.entreprise_id })
            .orderBy('compte.numero_compte', 'ASC')
            .getMany();

          // Si aucun compte trouvé, chercher dans PCG
          if (comptesFromPlan.length === 0) {
            comptesFromPlan = await pcgRepository
              .createQueryBuilder('pcg')
              .where('(pcg.numero_compte LIKE :classe6 OR pcg.numero_compte LIKE :classe7)', {
                classe6: '6%',
                classe7: '7%',
              })
              .orderBy('pcg.numero_compte', 'ASC')
              .getMany();
          }
        } else if (Array.isArray(comptesSpec)) {
          // D'abord chercher dans les comptes de l'entreprise
          comptesFromPlan = await comptesRepository
            .createQueryBuilder('compte')
            .where('compte.numero_compte IN (:...nums)', { nums: comptesSpec })
            .andWhere('compte.entreprise_id = :entrepriseId', { entrepriseId: params.entreprise_id })
            .orderBy('compte.numero_compte', 'ASC')
            .getMany();

          // Si aucun compte trouvé, chercher dans PCG
          if (comptesFromPlan.length === 0) {
            comptesFromPlan = await pcgRepository
              .createQueryBuilder('pcg')
              .where('pcg.numero_compte IN (:...nums)', { nums: comptesSpec })
              .orderBy('pcg.numero_compte', 'ASC')
              .getMany();
          }
        }
      } catch (e) {
        // Ignore parsing errors
      }
    } else if (mapping.compte_debut && mapping.compte_fin) {
      // Si compte_debut == compte_fin, chercher tous les comptes qui commencent par ce préfixe
      if (mapping.compte_debut === mapping.compte_fin) {
        // D'abord chercher dans les comptes de l'entreprise
        comptesFromPlan = await comptesRepository
          .createQueryBuilder('compte')
          .where('compte.numero_compte LIKE :prefix', { prefix: `${mapping.compte_debut}%` })
          .andWhere('compte.entreprise_id = :entrepriseId', { entrepriseId: params.entreprise_id })
          .orderBy('compte.numero_compte', 'ASC')
          .getMany();

        // Si aucun compte trouvé, chercher dans PCG
        if (comptesFromPlan.length === 0) {
          comptesFromPlan = await pcgRepository
            .createQueryBuilder('pcg')
            .where('pcg.numero_compte LIKE :prefix', { prefix: `${mapping.compte_debut}%` })
            .orderBy('pcg.numero_compte', 'ASC')
            .getMany();
        }
      } else {
        // Sinon, utiliser la plage >= et <=
        // D'abord chercher dans les comptes de l'entreprise
        comptesFromPlan = await comptesRepository
          .createQueryBuilder('compte')
          .where('compte.numero_compte >= :debut', { debut: mapping.compte_debut })
          .andWhere('compte.numero_compte <= :fin', { fin: mapping.compte_fin })
          .andWhere('compte.entreprise_id = :entrepriseId', { entrepriseId: params.entreprise_id })
          .orderBy('compte.numero_compte', 'ASC')
          .getMany();

        // Si aucun compte trouvé, chercher dans PCG
        if (comptesFromPlan.length === 0) {
          comptesFromPlan = await pcgRepository
            .createQueryBuilder('pcg')
            .where('pcg.numero_compte >= :debut', { debut: mapping.compte_debut })
            .andWhere('pcg.numero_compte <= :fin', { fin: mapping.compte_fin })
            .orderBy('pcg.numero_compte', 'ASC')
            .getMany();
        }
      }
    }

    // Calculer la balance par compte
    const balance = await this.calculerBalanceParCompte(
      params.entreprise_id,
      params.exercice_id,
      params.date_cloture,
    );

    // Construire la liste des comptes avec leurs soldes
    const comptes: DetailCompte[] = [];
    let total = 0;

    // Vérifier si c'est le résultat de l'exercice
    let isResultatExercice = false;
    if (mapping.comptes_specifiques) {
      try {
        const comptesSpec = JSON.parse(mapping.comptes_specifiques);
        isResultatExercice = comptesSpec?.type === 'resultat_exercice';
      } catch (e) {
        // Ignore
      }
    }

    for (const comptePlan of comptesFromPlan) {
      const numeroCompte = comptePlan.numero_compte;
      const solde = balance.get(numeroCompte) || 0;

      // Calculer le montant selon la section
      let montant = 0;

      if (isResultatExercice) {
        // Pour le résultat de l'exercice : afficher charges (6) et produits (7) séparément
        if (numeroCompte.startsWith('6')) {
          // Charges : débiteurs (positifs)
          montant = solde > 0 ? solde : 0;
        } else if (numeroCompte.startsWith('7')) {
          // Produits : créditeurs (négatifs) en valeur absolue
          montant = solde < 0 ? Math.abs(solde) : 0;
        }
      } else if (mapping.section === 'ACTIF') {
        // Les comptes 28 (amortissements), 29, 39, 49 (dépréciations) sont soustractifs
        const estCompteDeductif = numeroCompte.startsWith('28') || numeroCompte.startsWith('29') ||
                                   numeroCompte.startsWith('39') || numeroCompte.startsWith('49');

        if (estCompteDeductif) {
          // Pour les comptes déductifs, on prend les soldes créditeurs (négatifs) en valeur négative
          montant = solde < 0 ? solde : 0;
        } else {
          // Pour les comptes normaux d'actif, on prend les soldes débiteurs (positifs)
          montant = solde > 0 ? solde : 0;
        }
      } else if (mapping.section === 'PASSIF') {
        montant = solde < 0 ? Math.abs(solde) : 0;
      }

      // Toujours ajouter le compte, même avec montant = 0
      comptes.push({
        numero_compte: numeroCompte,
        libelle: comptePlan.libelle || '',
        solde: montant,
      });

      // Pour le résultat : Produits - Charges
      if (isResultatExercice && numeroCompte.startsWith('7')) {
        total += montant;  // Produits : à additionner (positif)
      } else if (isResultatExercice && numeroCompte.startsWith('6')) {
        total -= montant;  // Charges : à soustraire (pour avoir Produits - Charges)
      } else {
        total += montant;
      }
    }

    return {
      ligne_libelle: mapping.ligne_libelle,
      code_poste: mapping.code_poste || '',
      comptes,
      total,
      compte_debut: mapping.compte_debut,
      compte_fin: mapping.compte_fin,
      comptes_specifiques: mapping.comptes_specifiques,
    };
  }

  /**
   * Mettre à jour le mapping d'une ligne du bilan
   */
  async updateMapping(
    code_poste: string,
    compte_debut: string,
    compte_fin: string,
  ): Promise<BilanMapping> {
    const mapping = await this.bilanMappingRepository.findOne({
      where: { code_poste },
    });

    if (!mapping) {
      throw new Error(`Ligne bilan non trouvée: ${code_poste}`);
    }

    mapping.compte_debut = compte_debut;
    mapping.compte_fin = compte_fin;

    return await this.bilanMappingRepository.save(mapping);
  }
}
