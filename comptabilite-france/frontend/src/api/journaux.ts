import axios from 'axios';

const API_URL = 'http://localhost:3001/api/journaux';

export interface Journal {
  id?: number;
  entreprise_id: number;
  code: string;
  libelle: string;
  actif: boolean;
  date_creation: string;
}

export const journauxApi = {
  async findByEntreprise(entrepriseId: number): Promise<Journal[]> {
    const response = await axios.get(`${API_URL}?entreprise_id=${entrepriseId}`);
    return response.data;
  },
};
