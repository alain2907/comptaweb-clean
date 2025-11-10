import { localApiGet, localApiPost, localApiPatch, localApiDelete } from '../lib/dualApiClient';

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
  numero_piece: string;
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
    const url = `/ecritures?${params}`;
    console.log('[ecrituresApi] getAll appelé', { entrepriseId, exerciceId, url });
    const result = await localApiGet<Ecriture[]>(url);
    console.log('[ecrituresApi] getAll résultat', { count: result.length, result });
    return result;
  },

  async getOne(id: number): Promise<Ecriture> {
    return localApiGet<Ecriture>(`/ecritures/${id}`);
  },

  async create(ecriture: Omit<Ecriture, 'id' | 'date_creation'>): Promise<Ecriture> {
    return localApiPost<Ecriture>('/ecritures', ecriture);
  },

  async update(id: number, ecriture: Omit<Ecriture, 'id' | 'date_creation'>): Promise<Ecriture> {
    return localApiPatch<Ecriture>(`/ecritures/${id}`, ecriture);
  },

  async delete(id: number): Promise<void> {
    return localApiDelete<void>(`/ecritures/${id}`);
  },

  async deleteAll(entrepriseId: number, exerciceId?: number): Promise<{ deleted: number; message: string }> {
    const params = new URLSearchParams({ entreprise_id: entrepriseId.toString() });
    if (exerciceId) {
      params.append('exercice_id', exerciceId.toString());
    }
    return localApiDelete<{ deleted: number; message: string }>(`/ecritures?${params}`);
  },
};
