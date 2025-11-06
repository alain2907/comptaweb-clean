import axios from 'axios';

const API_URL = 'http://localhost:3001/api/libelle-compte-maps';

export interface LibelleCompteMap {
  id: number;
  entreprise_id: number;
  libelle: string;
  numero_compte: string;
  date_creation: Date;
  date_modification: Date;
}

export const libelleCompteMapsApi = {
  async findByEntreprise(entrepriseId: number): Promise<LibelleCompteMap[]> {
    const response = await axios.get(`${API_URL}?entreprise_id=${entrepriseId}`);
    return response.data;
  },

  async upsert(
    entrepriseId: number,
    libelle: string,
    numeroCompte: string,
  ): Promise<LibelleCompteMap> {
    const response = await axios.post(API_URL, {
      entreprise_id: entrepriseId,
      libelle,
      numero_compte: numeroCompte,
    });
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await axios.delete(`${API_URL}/${id}`);
  },
};
