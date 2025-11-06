import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export interface Entreprise {
  id?: number;
  raison_sociale: string;
  siret?: string;
  forme_juridique?: string;
  adresse?: string;
  code_postal?: string;
  ville?: string;
  telephone?: string;
  email?: string;
  capital_social?: number;
  numero_tva_intra?: string;
  code_naf?: string;
  regime_fiscal?: string;
  notes?: string;
  actif?: boolean;
}

export const entreprisesApi = {
  async getAll(): Promise<Entreprise[]> {
    const response = await axios.get(`${API_URL}/entreprises`);
    return response.data;
  },

  async getOne(id: number): Promise<Entreprise> {
    const response = await axios.get(`${API_URL}/entreprises/${id}`);
    return response.data;
  },

  async create(entreprise: Entreprise): Promise<Entreprise> {
    const response = await axios.post(`${API_URL}/entreprises`, entreprise);
    return response.data;
  },

  async update(id: number, entreprise: Partial<Entreprise>): Promise<Entreprise> {
    const response = await axios.patch(`${API_URL}/entreprises/${id}`, entreprise);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/entreprises/${id}`);
  },
};
