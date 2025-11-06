import axios from 'axios';

const API_URL = 'http://localhost:3001/api';

export interface Exercice {
  id?: number;
  entreprise_id: number;
  annee: number;
  date_debut: string;
  date_fin: string;
  cloture?: boolean;
  date_creation?: string;
}

export const exercicesApi = {
  async getAll(): Promise<Exercice[]> {
    const response = await axios.get(`${API_URL}/exercices`);
    return response.data;
  },

  async getByEntreprise(entrepriseId: number): Promise<Exercice[]> {
    const response = await axios.get(`${API_URL}/exercices/entreprise/${entrepriseId}`);
    return response.data;
  },

  async getOne(id: number): Promise<Exercice> {
    const response = await axios.get(`${API_URL}/exercices/${id}`);
    return response.data;
  },

  async create(exercice: Partial<Exercice>): Promise<Exercice> {
    const response = await axios.post(`${API_URL}/exercices`, exercice);
    return response.data;
  },

  async update(id: number, exercice: Partial<Exercice>): Promise<Exercice> {
    const response = await axios.patch(`${API_URL}/exercices/${id}`, exercice);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/exercices/${id}`);
  },
};
