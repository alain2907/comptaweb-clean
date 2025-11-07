import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export interface FournisseurDebiteur {
  compte: string;
  solde: number;
}

export interface ReleveFournisseur {
  id: number;
  entreprise_id: number;
  exercice_id: number;
  mois: number;
  annee: number;
  compte_fournisseur: string;
  montant_releve: number;
  ecriture_id: number;
  date_creation: string;
}

export const relevesFournisseursApi = {
  async trouverFournisseursDebiteurs(
    entrepriseId: number,
    exerciceId: number,
    mois: number,
    annee: number,
  ): Promise<FournisseurDebiteur[]> {
    const response = await axios.get(`${API_URL}/api/releves-fournisseurs/fournisseurs-debiteurs`, {
      params: { entreprise_id: entrepriseId, exercice_id: exerciceId, mois, annee },
    });
    return response.data;
  },

  async traiterReleveFournisseur(
    entrepriseId: number,
    exerciceId: number,
    mois: number,
    annee: number,
    compteFournisseur: string,
    montant: number,
    compteContrepartie: string,
  ): Promise<ReleveFournisseur> {
    const response = await axios.post(`${API_URL}/api/releves-fournisseurs/traiter-un`, {
      entreprise_id: entrepriseId,
      exercice_id: exerciceId,
      mois,
      annee,
      compte_fournisseur: compteFournisseur,
      montant,
      compte_contrepartie: compteContrepartie,
    });
    return response.data;
  },

  async traiterTousLesReleves(
    entrepriseId: number,
    exerciceId: number,
    mois: number,
    annee: number,
    compteContrepartie: string,
  ): Promise<ReleveFournisseur[]> {
    const response = await axios.post(`${API_URL}/api/releves-fournisseurs/traiter-tous`, {
      entreprise_id: entrepriseId,
      exercice_id: exerciceId,
      mois,
      annee,
      compte_contrepartie: compteContrepartie,
    });
    return response.data;
  },

  async listerRelevesFournisseurs(entrepriseId: number, exerciceId?: number): Promise<ReleveFournisseur[]> {
    const response = await axios.get(`${API_URL}/api/releves-fournisseurs/liste`, {
      params: { entreprise_id: entrepriseId, exercice_id: exerciceId },
    });
    return response.data;
  },

  async supprimerReleveFournisseur(id: number): Promise<void> {
    await axios.delete(`${API_URL}/api/releves-fournisseurs/${id}`);
  },
};
