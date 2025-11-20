import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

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

export interface GetBilanParams {
  entreprise_id: number;
  exercice_id: number;
  date_cloture: string;
  comparatif?: boolean;
  exercice_id_n_1?: number;
  date_cloture_n_1?: string;
}

export const bilanApi = {
  getBilan: async (params: GetBilanParams): Promise<ResultatBilan> => {
    const response = await axios.get(`${API_URL}/bilan`, { params });
    return response.data;
  },
};
