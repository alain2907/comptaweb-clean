import axios from 'axios';

const API_URL = '/api/taux-tva';

export interface TauxTVA {
  id?: number;
  entreprise_id: number;
  libelle: string;
  taux: number;
  type: 'collectee' | 'deductible';
  actif?: boolean;
}

export const tauxTvaApi = {
  async getAll(entrepriseId: number): Promise<TauxTVA[]> {
    const response = await axios.get(`${API_URL}?entreprise_id=${entrepriseId}`);
    return response.data;
  },

  async getOne(id: number): Promise<TauxTVA> {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  async create(taux: Omit<TauxTVA, 'id'>): Promise<TauxTVA> {
    const response = await axios.post(API_URL, taux);
    return response.data;
  },

  async update(id: number, data: Partial<TauxTVA>): Promise<TauxTVA> {
    const response = await axios.patch(`${API_URL}/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },
};
