import { localApiCall } from '../lib/dualApiClient';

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

    const response = await localApiCall('/fec/import', {
      method: 'POST',
      body: formData,
      headers: {}, // Ne pas définir Content-Type, le navigateur le fera automatiquement pour FormData
    });

    return response.json();
  },
};
