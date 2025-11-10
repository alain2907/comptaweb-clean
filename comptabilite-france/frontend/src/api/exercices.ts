import { localApiGet, localApiPost, localApiPatch, localApiDelete } from '../lib/dualApiClient';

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
    return localApiGet<Exercice[]>('/api/exercices');
  },

  async getByEntreprise(entrepriseId: number): Promise<Exercice[]> {
    return localApiGet<Exercice[]>(`/api/exercices/entreprise/${entrepriseId}`);
  },

  async getOne(id: number): Promise<Exercice> {
    return localApiGet<Exercice>(`/api/exercices/${id}`);
  },

  async create(exercice: Partial<Exercice>): Promise<Exercice> {
    return localApiPost<Exercice>('/api/exercices', exercice);
  },

  async update(id: number, exercice: Partial<Exercice>): Promise<Exercice> {
    return localApiPatch<Exercice>(`/api/exercices/${id}`, exercice);
  },

  async delete(id: number): Promise<void> {
    await localApiDelete<void>(`/api/exercices/${id}`);
  },
};
