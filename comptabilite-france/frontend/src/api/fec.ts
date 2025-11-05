import axios from 'axios';

const API_URL = '/api/fec';

export interface ImportFECResult {
  success: boolean;
  imported: number;
  errors: string[];
}

export const fecApi = {
  async importFEC(
    file: File,
    entrepriseId: number,
    exerciceId: number
  ): Promise<ImportFECResult> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('entreprise_id', entrepriseId.toString());
    formData.append('exercice_id', exerciceId.toString());

    const response = await axios.post(`${API_URL}/import`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  },
};
