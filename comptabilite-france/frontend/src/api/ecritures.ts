import axios from 'axios';

const API_URL = '/api';

export interface LigneEcriture {
  id?: number;
  numero_compte: string;
  libelle_compte: string;
  debit: number;
  credit: number;
}

export interface Ecriture {
  id?: number;
  journal_id: number;
  exercice_id: number;
  entreprise_id: number;
  date_ecriture: string;
  numero_piece?: string;
  libelle: string;
  lignes: LigneEcriture[];
  date_creation?: string;
}

export const ecrituresApi = {
  async getAll(entrepriseId: number, exerciceId?: number): Promise<Ecriture[]> {
    const params = new URLSearchParams({ entreprise_id: entrepriseId.toString() });
    if (exerciceId) {
      params.append('exercice_id', exerciceId.toString());
    }
    const response = await axios.get(`${API_URL}/ecritures?${params}`);
    return response.data;
  },

  async getOne(id: number): Promise<Ecriture> {
    const response = await axios.get(`${API_URL}/ecritures/${id}`);
    return response.data;
  },

  async create(ecriture: Omit<Ecriture, 'id' | 'date_creation'>): Promise<Ecriture> {
    const response = await axios.post(`${API_URL}/ecritures`, ecriture);
    return response.data;
  },

  async update(id: number, ecriture: Omit<Ecriture, 'id' | 'date_creation'>): Promise<Ecriture> {
    const response = await axios.patch(`${API_URL}/ecritures/${id}`, ecriture);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/ecritures/${id}`);
  },

  async deleteAll(entrepriseId: number, exerciceId?: number): Promise<{ deleted: number; message: string }> {
    const params = new URLSearchParams({ entreprise_id: entrepriseId.toString() });
    if (exerciceId) {
      params.append('exercice_id', exerciceId.toString());
    }
    const response = await axios.delete(`${API_URL}/ecritures?${params}`);
    return response.data;
  },
};
