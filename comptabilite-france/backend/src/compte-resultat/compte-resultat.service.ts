import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CompteResultatMapping } from './compte-resultat-mapping.entity';
import { LigneEcriture } from '../ecritures/ligne-ecriture.entity';
import { Ecriture } from '../ecritures/ecriture.entity';

export interface LigneCompteResultat {
  section: string;
  ligne_libelle: string;
  code_poste: string;
  niveau: number;
  montant_n: number;
  montant_n_1?: number;
  ordre_affichage: number;
  categorie: string;
}

export interface ResultatCompteResultat {
  produits_exploitation: LigneCompteResultat[];
  charges_exploitation: LigneCompteResultat[];
  resultat_exploitation: number;
  produits_financiers: LigneCompteResultat[];
  charges_financieres: LigneCompteResultat[];
  resultat_financier: number;
  resultat_courant_avant_impots: number;
  produits_exceptionnels: LigneCompteResultat[];
  charges_exceptionnelles: LigneCompteResultat[];
  resultat_exceptionnel: number;
  participation_salaries: number;
  impots_benefices: number;
  resultat_net: number;
  total_produits: number;
  total_charges: number;
}

export interface DetailCompte {
  numero_compte: string;
  libelle: string;
  solde: number;
}

export interface DetailLigneCompteResultat {
  ligne_libelle: string;
  code_poste: string;
  comptes: DetailCompte[];
  total: number;
  compte_debut: string | null;
  compte_fin: string | null;
  comptes_specifiques: string | null;
}

@Injectable()
export class CompteResultatService {
  constructor(
    @InjectRepository(CompteResultatMapping)
    private compteResultatMappingRepository: Repository<CompteResultatMapping>,
    @InjectRepository(LigneEcriture)
    private ligneEcritureRepository: Repository<LigneEcriture>,
    @InjectRepository(Ecriture)
    private ecritureRepository: Repository<Ecriture>,
  ) {}

  async calculerCompteResultat(params: {
    entreprise_id: number;
    exercice_id: number;
    date_debut: string;
    date_fin: string;
    comparatif?: boolean;
    exercice_id_n_1?: number;
    date_debut_n_1?: string;
    date_fin_n_1?: string;
  }): Promise<ResultatCompteResultat> {
    const {
      entreprise_id,
      exercice_id,
      date_debut,
      date_fin,
      comparatif,
      exercice_id_n_1,
      date_debut_n_1,
      date_fin_n_1,
    } = params;

    // Réinitialiser le cache de calcul pour chaque nouveau calcul
    this.calculCache.clear();

    // Récupérer le mapping du compte de résultat
    const mappings = await this.compteResultatMappingRepository.find({
      where: { actif: true },
      order: { ordre_affichage: 'ASC' },
    });

    // Calculer la balance pour l'année N
    const balanceN = await this.calculerBalanceParCompte(
      entreprise_id,
      exercice_id,
      date_debut,
      date_fin,
    );

    // Calculer la balance pour l'année N-1 si comparatif
    let balanceN1: Map<string, number> | undefined;
    if (comparatif && exercice_id_n_1 && date_debut_n_1 && date_fin_n_1) {
      balanceN1 = await this.calculerBalanceParCompte(
        entreprise_id,
        exercice_id_n_1,
        date_debut_n_1,
        date_fin_n_1,
      );
    }

    // Construire les lignes du compte de résultat
    const lignes: LigneCompteResultat[] = [];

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
        categorie: mapping.categorie || '',
      });
    }

    // Séparer par catégorie
    const produits_exploitation = lignes.filter(
      (l) => l.section === 'PRODUITS' && l.categorie === 'EXPLOITATION',
    );
    const charges_exploitation = lignes.filter(
      (l) => l.section === 'CHARGES' && l.categorie === 'EXPLOITATION',
    );
    const produits_financiers = lignes.filter(
      (l) => l.section === 'PRODUITS' && l.categorie === 'FINANCIER',
    );
    const charges_financieres = lignes.filter(
      (l) => l.section === 'CHARGES' && l.categorie === 'FINANCIER',
    );
    const produits_exceptionnels = lignes.filter(
      (l) => l.section === 'PRODUITS' && l.categorie === 'EXCEPTIONNEL',
    );
    const charges_exceptionnelles = lignes.filter(
      (l) => l.section === 'CHARGES' && l.categorie === 'EXCEPTIONNEL',
    );

    // Calculer les résultats intermédiaires
    const ligneResultatExploitation = lignes.find((l) => l.code_poste === 'GG');
    const resultat_exploitation = ligneResultatExploitation
      ? ligneResultatExploitation.montant_n
      : 0;

    const ligneResultatFinancier = lignes.find((l) => l.code_poste === 'GV');
    const resultat_financier = ligneResultatFinancier
      ? ligneResultatFinancier.montant_n
      : 0;

    const ligneResultatCourant = lignes.find((l) => l.code_poste === 'GW');
    const resultat_courant_avant_impots = ligneResultatCourant
      ? ligneResultatCourant.montant_n
      : 0;

    const ligneResultatExceptionnel = lignes.find((l) => l.code_poste === 'HI');
    const resultat_exceptionnel = ligneResultatExceptionnel
      ? ligneResultatExceptionnel.montant_n
      : 0;

    const ligneParticipation = lignes.find((l) => l.code_poste === 'HJ');
    const participation_salaries = ligneParticipation
      ? ligneParticipation.montant_n
      : 0;

    const ligneImpots = lignes.find((l) => l.code_poste === 'HK');
    const impots_benefices = ligneImpots ? ligneImpots.montant_n : 0;

    const ligneResultatNet = lignes.find((l) => l.code_poste === 'HN');
    const resultat_net = ligneResultatNet ? ligneResultatNet.montant_n : 0;

    const ligneTotalProduits = lignes.find((l) => l.code_poste === 'HL');
    const total_produits = ligneTotalProduits ? ligneTotalProduits.montant_n : 0;

    const ligneTotalCharges = lignes.find((l) => l.code_poste === 'HM');
    const total_charges = ligneTotalCharges ? ligneTotalCharges.montant_n : 0;

    const result = {
      produits_exploitation,
      charges_exploitation,
      resultat_exploitation,
      produits_financiers,
      charges_financieres,
      resultat_financier,
      resultat_courant_avant_impots,
      produits_exceptionnels,
      charges_exceptionnelles,
      resultat_exceptionnel,
      participation_salaries,
      impots_benefices,
      resultat_net,
      total_produits,
      total_charges,
    };

    console.log(`[CR RESULT] Total produits: ${total_produits}, Total charges: ${total_charges}, Résultat net: ${resultat_net}`);
    console.log(`[CR RESULT] Lignes retournées - Produits expl: ${produits_exploitation.length}, Charges expl: ${charges_exploitation.length}`);

    return result;
  }

  private async calculerBalanceParCompte(
    entreprise_id: number,
    exercice_id: number,
    date_debut: string,
    date_fin: string,
  ): Promise<Map<string, number>> {
    console.log(`[CR BALANCE] Calcul balance pour entreprise ${entreprise_id}, exercice ${exercice_id}, période ${date_debut} -> ${date_fin}`);

    // Récupérer toutes les lignes d'écriture dans la période
    const lignes = await this.ligneEcritureRepository
      .createQueryBuilder('ligne')
      .innerJoin('ligne.ecriture', 'ecriture')
      .innerJoin('ecriture.exercice', 'exercice')
      .where('exercice.entreprise_id = :entreprise_id', { entreprise_id })
      .andWhere('ecriture.exercice_id = :exercice_id', { exercice_id })
      .andWhere('ecriture.date_ecriture >= :date_debut', { date_debut })
      .andWhere('ecriture.date_ecriture <= :date_fin', { date_fin })
      .getMany();

    console.log(`[CR BALANCE] Trouvé ${lignes.length} lignes d'écriture`);

    // Calculer le solde par compte
    const balance = new Map<string, number>();

    for (const ligne of lignes) {
      const solde = balance.get(ligne.numero_compte) || 0;
      // Pour le CR : crédit - débit (les produits sont au crédit, les charges au débit)
      balance.set(
        ligne.numero_compte,
        solde + Number(ligne.credit) - Number(ligne.debit),
      );
    }

    console.log(`[CR BALANCE] Balance calculée pour ${balance.size} comptes différents`);

    // Logger tous les comptes des classes 6 et 7
    let totalClass6 = 0;
    let totalClass7 = 0;
    for (const [compte, solde] of balance.entries()) {
      if (compte.startsWith('6')) {
        console.log(`[CR BALANCE] Classe 6: ${compte} = ${solde}`);
        totalClass6 += Math.abs(solde);
      } else if (compte.startsWith('7')) {
        console.log(`[CR BALANCE] Classe 7: ${compte} = ${solde}`);
        totalClass7 += Math.abs(solde);
      }
    }
    console.log(`[CR BALANCE] Total Charges (classe 6): ${totalClass6}`);
    console.log(`[CR BALANCE] Total Produits (classe 7): ${totalClass7}`);

    return balance;
  }

  // Cache pour éviter les calculs redondants et la récursion infinie
  private calculCache = new Map<string, number>();

  private calculerMontantLigne(
    mapping: CompteResultatMapping,
    balance: Map<string, number>,
    allMappings?: CompteResultatMapping[],
  ): number {
    // Vérifier le cache pour éviter la récursion infinie
    const cacheKey = `${mapping.id || mapping.code_poste}`;
    if (this.calculCache.has(cacheKey)) {
      return this.calculCache.get(cacheKey)!;
    }

    // Mettre 0 temporairement dans le cache pour détecter les boucles
    this.calculCache.set(cacheKey, 0);

    let montant = 0;

    // Cas spécial : calculs (sommes, différences, etc.)
    if (mapping.comptes_specifiques) {
      try {
        const comptesSpec = JSON.parse(mapping.comptes_specifiques);

        // Cas spécial : Total des produits (HL)
        // On ne compte que les lignes de détail (niveau 3) qui sont des vrais produits
        if (comptesSpec?.type === 'total_produits' && allMappings) {
          const produits = allMappings.filter((m) =>
            m.section === 'PRODUITS' &&
            m.niveau === 3 &&
            m.code_poste !== 'HL'
          );
          montant = produits.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Total des charges (HM)
        // On ne compte que les lignes de détail (niveau 3) qui sont des vraies charges
        if (comptesSpec?.type === 'total_charges' && allMappings) {
          const charges = allMappings.filter((m) =>
            m.section === 'CHARGES' &&
            m.niveau === 3 &&
            m.code_poste !== 'HM'
          );
          montant = charges.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Résultat net (HN)
        if (comptesSpec?.type === 'resultat_net' && allMappings) {
          const totalProduits = allMappings.find((m) => m.code_poste === 'HL');
          const totalCharges = allMappings.find((m) => m.code_poste === 'HM');
          const produits = totalProduits ? this.calculerMontantLigne(totalProduits, balance, allMappings) : 0;
          const charges = totalCharges ? this.calculerMontantLigne(totalCharges, balance, allMappings) : 0;
          montant = produits - charges;
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Résultat d'exploitation (GG) = I - II
        // Uniquement les lignes de détail (niveau 3)
        if (comptesSpec?.type === 'resultat_exploitation' && allMappings) {
          const produitsExpl = allMappings.filter((m) =>
            m.section === 'PRODUITS' &&
            m.categorie === 'EXPLOITATION' &&
            m.niveau === 3 &&
            m.code_poste !== 'GG' &&
            m.code_poste !== 'FR'
          );
          const chargesExpl = allMappings.filter((m) =>
            m.section === 'CHARGES' &&
            m.categorie === 'EXPLOITATION' &&
            m.niveau === 3 &&
            m.code_poste !== 'GG' &&
            m.code_poste !== 'GF'
          );
          const produits = produitsExpl.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          const charges = chargesExpl.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          montant = produits - charges;
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Résultat financier (GV) = V - VI
        // Uniquement les lignes de détail (niveau 3)
        if (comptesSpec?.type === 'resultat_financier' && allMappings) {
          const produitsFin = allMappings.filter((m) =>
            m.section === 'PRODUITS' &&
            m.categorie === 'FINANCIER' &&
            m.niveau === 3 &&
            m.code_poste !== 'GV' &&
            m.code_poste !== 'GP'
          );
          const chargesFin = allMappings.filter((m) =>
            m.section === 'CHARGES' &&
            m.categorie === 'FINANCIER' &&
            m.niveau === 3 &&
            m.code_poste !== 'GV' &&
            m.code_poste !== 'GU'
          );
          const produits = produitsFin.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          const charges = chargesFin.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          montant = produits - charges;
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Résultat courant avant impôts (GW) = III + VII
        if (comptesSpec?.type === 'resultat_courant' && allMappings) {
          const resultExpl = allMappings.find((m) => m.code_poste === 'GG');
          const resultFin = allMappings.find((m) => m.code_poste === 'GV');
          const expl = resultExpl ? this.calculerMontantLigne(resultExpl, balance, allMappings) : 0;
          const fin = resultFin ? this.calculerMontantLigne(resultFin, balance, allMappings) : 0;
          montant = expl + fin;
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Résultat exceptionnel (HI) = IX - X
        // Uniquement les lignes de détail (niveau 3)
        if (comptesSpec?.type === 'resultat_exceptionnel' && allMappings) {
          const produitsExc = allMappings.filter((m) =>
            m.section === 'PRODUITS' &&
            m.categorie === 'EXCEPTIONNEL' &&
            m.niveau === 3 &&
            m.code_poste !== 'HI' &&
            m.code_poste !== 'HD'
          );
          const chargesExc = allMappings.filter((m) =>
            m.section === 'CHARGES' &&
            m.categorie === 'EXCEPTIONNEL' &&
            m.niveau === 3 &&
            m.code_poste !== 'HI' &&
            m.code_poste !== 'HI_TOTAL'
          );
          const produits = produitsExc.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          const charges = chargesExc.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          montant = produits - charges;
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Total produits d'exploitation (FR = I)
        if (comptesSpec?.type === 'total_produits_exploitation' && allMappings) {
          const produits = allMappings.filter((m) => m.section === 'PRODUITS' && m.categorie === 'EXPLOITATION' && m.code_poste !== 'FR' && m.niveau === 3);
          montant = produits.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Total charges d'exploitation (GF = II)
        if (comptesSpec?.type === 'total_charges_exploitation' && allMappings) {
          const charges = allMappings.filter((m) => m.section === 'CHARGES' && m.categorie === 'EXPLOITATION' && m.code_poste !== 'GF' && m.niveau === 3);
          montant = charges.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Total produits financiers (GP = V)
        if (comptesSpec?.type === 'total_produits_financiers' && allMappings) {
          const produits = allMappings.filter((m) => m.section === 'PRODUITS' && m.categorie === 'FINANCIER' && m.code_poste !== 'GP' && m.niveau === 3);
          montant = produits.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Total charges financières (GU = VI)
        if (comptesSpec?.type === 'total_charges_financieres' && allMappings) {
          const charges = allMappings.filter((m) => m.section === 'CHARGES' && m.categorie === 'FINANCIER' && m.code_poste !== 'GU' && m.niveau === 3);
          montant = charges.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Total produits exceptionnels (HD = VII)
        if (comptesSpec?.type === 'total_produits_exceptionnels' && allMappings) {
          const produits = allMappings.filter((m) => m.section === 'PRODUITS' && m.categorie === 'EXCEPTIONNEL' && m.code_poste !== 'HD' && m.niveau === 3);
          montant = produits.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Total charges exceptionnelles (HI_TOTAL = VIII)
        if (comptesSpec?.type === 'total_charges_exceptionnelles' && allMappings) {
          const charges = allMappings.filter((m) => m.section === 'CHARGES' && m.categorie === 'EXCEPTIONNEL' && m.code_poste !== 'HI_TOTAL' && m.niveau === 3);
          montant = charges.reduce((sum, m) => sum + this.calculerMontantLigne(m, balance, allMappings), 0);
          this.calculCache.set(cacheKey, montant);
          return montant;
        }

        // Cas spécial : Somme de lignes (pour les totaux/sous-totaux)
        if (
          comptesSpec?.type === 'somme_lignes' &&
          Array.isArray(comptesSpec?.codes) &&
          allMappings
        ) {
          let somme = 0;
          for (const code of comptesSpec.codes) {
            const ligneMapping = allMappings.find(
              (m) => m.code_cerfa === code || m.code_poste === code,
            );
            if (ligneMapping) {
              somme += this.calculerMontantLigne(
                ligneMapping,
                balance,
                allMappings,
              );
            }
          }
          this.calculCache.set(cacheKey, somme);
          return somme;
        }

        // Cas spécial : Différence de lignes
        if (
          comptesSpec?.type === 'difference_lignes' &&
          comptesSpec?.base &&
          comptesSpec?.soustrait &&
          allMappings
        ) {
          const baseMapping = allMappings.find(
            (m) =>
              m.code_cerfa === comptesSpec.base ||
              m.code_poste === comptesSpec.base,
          );
          const soustraitMapping = allMappings.find(
            (m) =>
              m.code_cerfa === comptesSpec.soustrait ||
              m.code_poste === comptesSpec.soustrait,
          );

          const baseValue = baseMapping
            ? this.calculerMontantLigne(baseMapping, balance, allMappings)
            : 0;
          const soustraitValue = soustraitMapping
            ? this.calculerMontantLigne(soustraitMapping, balance, allMappings)
            : 0;

          montant = baseValue - soustraitValue;
          this.calculCache.set(cacheKey, montant);
          return montant;
        }
      } catch (e) {
        // Ignore parsing errors
      }
    }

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
          // Plage de comptes : vérifier si le compte est dans la plage
          const prefixLength = mapping.compte_debut.length;
          const debutNum = parseInt(mapping.compte_debut);
          const finNum = parseInt(mapping.compte_fin);

          for (let prefix = debutNum; prefix <= finNum; prefix++) {
            const prefixStr = prefix.toString().padStart(prefixLength, '0');
            if (compte.startsWith(prefixStr)) {
              correspondance = true;
              break;
            }
          }
        }
      }

      // Vérifier les comptes spécifiques
      if (mapping.comptes_specifiques) {
        try {
          const comptesSpec = JSON.parse(mapping.comptes_specifiques);
          if (Array.isArray(comptesSpec)) {
            // Vérifier si le compte correspond exactement ou commence par un préfixe de la liste
            correspondance = comptesSpec.some(
              (prefix) => compte === prefix || compte.startsWith(prefix),
            );
          }
        } catch (e) {
          // Ignore parsing errors
        }
      }

      if (correspondance) {
        // Pour le CR : on prend la valeur absolue du solde quel que soit le sens
        // Car balance = crédit - débit, et selon la saisie les comptes peuvent être dans un sens ou l'autre
        const contribution = Math.abs(solde);
        montant += contribution;
      }
    }

    // Mettre en cache et retourner
    this.calculCache.set(cacheKey, montant);
    return montant;
  }

  /**
   * Obtenir le détail des comptes pour une ligne spécifique du compte de résultat
   */
  async getDetailLigne(params: {
    code_poste: string;
    entreprise_id: number;
    exercice_id: number;
    date_debut: string;
    date_fin: string;
  }): Promise<DetailLigneCompteResultat> {
    // Récupérer le mapping de la ligne
    const mapping = await this.compteResultatMappingRepository.findOne({
      where: { code_poste: params.code_poste },
    });

    if (!mapping) {
      throw new Error(
        `Ligne compte de résultat non trouvée: ${params.code_poste}`,
      );
    }

    // Calculer la balance par compte
    const balance = await this.calculerBalanceParCompte(
      params.entreprise_id,
      params.exercice_id,
      params.date_debut,
      params.date_fin,
    );

    // Construire la liste des comptes avec leurs soldes
    const comptes: DetailCompte[] = [];
    let total = 0;

    // Parcourir la balance et filtrer les comptes qui correspondent au mapping
    for (const [numeroCompte, solde] of balance.entries()) {
      let correspondance = false;

      // Vérifier si le compte correspond au mapping
      if (mapping.compte_debut && mapping.compte_fin) {
        if (mapping.compte_debut === mapping.compte_fin) {
          correspondance = numeroCompte.startsWith(mapping.compte_debut);
        } else {
          const prefixLength = mapping.compte_debut.length;
          const debutNum = parseInt(mapping.compte_debut);
          const finNum = parseInt(mapping.compte_fin);

          for (let prefix = debutNum; prefix <= finNum; prefix++) {
            const prefixStr = prefix.toString().padStart(prefixLength, '0');
            if (numeroCompte.startsWith(prefixStr)) {
              correspondance = true;
              break;
            }
          }
        }
      }

      // Vérifier les comptes spécifiques
      if (mapping.comptes_specifiques) {
        try {
          const comptesSpec = JSON.parse(mapping.comptes_specifiques);
          if (Array.isArray(comptesSpec)) {
            correspondance = comptesSpec.some(
              (prefix) =>
                numeroCompte === prefix || numeroCompte.startsWith(prefix),
            );
          }
        } catch (e) {
          // Ignore
        }
      }

      if (!correspondance) continue;

      // Calculer le montant selon la section
      let montant = 0;
      if (mapping.section === 'PRODUITS') {
        montant = solde > 0 ? solde : 0;
      } else if (mapping.section === 'CHARGES') {
        montant = solde < 0 ? Math.abs(solde) : 0;
      }

      if (montant === 0) continue;

      // Récupérer le libellé du compte
      const ligneEcriture = await this.ligneEcritureRepository
        .createQueryBuilder('ligne')
        .innerJoin('ligne.ecriture', 'ecriture')
        .where('ligne.numero_compte = :numeroCompte', { numeroCompte })
        .andWhere('ecriture.exercice_id = :exercice_id', {
          exercice_id: params.exercice_id,
        })
        .orderBy('ecriture.date_ecriture', 'DESC')
        .limit(1)
        .getOne();

      comptes.push({
        numero_compte: numeroCompte,
        libelle: ligneEcriture?.libelle_compte || numeroCompte,
        solde: montant,
      });

      total += montant;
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
   * Mettre à jour le mapping d'une ligne du compte de résultat
   */
  async updateMapping(
    code_poste: string,
    compte_debut: string,
    compte_fin: string,
  ): Promise<CompteResultatMapping> {
    const mapping = await this.compteResultatMappingRepository.findOne({
      where: { code_poste },
    });

    if (!mapping) {
      throw new Error(
        `Ligne compte de résultat non trouvée: ${code_poste}`,
      );
    }

    mapping.compte_debut = compte_debut;
    mapping.compte_fin = compte_fin;

    return await this.compteResultatMappingRepository.save(mapping);
  }
}
