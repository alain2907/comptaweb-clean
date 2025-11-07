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

  async getById(id: number): Promise<Journal> {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  async create(journal: Omit<Journal, 'id' | 'date_creation'>): Promise<Journal> {
    const response = await axios.post(API_URL, journal);
    return response.data;
  },

  async update(id: number, journal: Partial<Journal>): Promise<Journal> {
    const response = await axios.patch(`${API_URL}/${id}`, journal);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },
};
