import axios from 'axios';

const API_URL = '/api/comptes';

export interface Compte {
  id?: number;
  entreprise_id: number;
  numero_compte: string;
  libelle: string;
  taux_tva?: number;
  compte_charge?: string | null;
  compte_tva?: string | null;
}

export const comptesApi = {
  async getAll(entrepriseId: number): Promise<Compte[]> {
    const response = await axios.get(`${API_URL}?entreprise_id=${entrepriseId}`);
    return response.data;
  },

  async findByEntreprise(entrepriseId: number): Promise<Compte[]> {
    const response = await axios.get(`${API_URL}?entreprise_id=${entrepriseId}`);
    return response.data;
  },

  async search(entrepriseId: number, query: string): Promise<Compte[]> {
    const response = await axios.get(`${API_URL}/search?entreprise_id=${entrepriseId}&q=${query}`);
    return response.data;
  },

  async create(compte: Omit<Compte, 'id'>): Promise<Compte> {
    const response = await axios.post(API_URL, compte);
    return response.data;
  },

  async update(id: number, data: { libelle?: string; taux_tva?: number | null; compte_charge?: string | null; compte_tva?: string | null }): Promise<Compte> {
    const response = await axios.patch(`${API_URL}/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },
};
