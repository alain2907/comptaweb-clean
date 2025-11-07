import axios from 'axios';

const API_URL = '/api/backup';

export interface Backup {
  name: string;
  size: number;
  date: Date;
}

export const backupApi = {
  async exportDatabase(): Promise<Blob> {
    const response = await axios.get(`${API_URL}/export`, {
      responseType: 'blob',
    });
    return response.data;
  },

  async importDatabase(file: File): Promise<{ message: string }> {
    const formData = new FormData();
    formData.append('file', file);

    const response = await axios.post(`${API_URL}/import`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  async listBackups(): Promise<Backup[]> {
    const response = await axios.get(`${API_URL}/list`);
    return response.data;
  },
};
