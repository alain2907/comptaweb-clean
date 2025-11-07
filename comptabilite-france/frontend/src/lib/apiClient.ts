import { auth } from './firebase.client';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/**
 * Wrapper pour appeler le backend NestJS avec le token Firebase
 */
export async function apiCall(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  // Récupérer le token Firebase si l'utilisateur est connecté
  const user = auth?.currentUser;
  const token = user ? await user.getIdToken() : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  // Ajouter le token d'authentification si disponible
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const url = endpoint.startsWith('http') ? endpoint : `${API_URL}${endpoint}`;

  return fetch(url, {
    ...options,
    headers,
  });
}

/**
 * Helper pour les requêtes GET
 */
export async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await apiCall(endpoint, { method: 'GET' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Helper pour les requêtes POST
 */
export async function apiPost<T>(endpoint: string, data: any): Promise<T> {
  const response = await apiCall(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Helper pour les requêtes PUT
 */
export async function apiPut<T>(endpoint: string, data: any): Promise<T> {
  const response = await apiCall(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Helper pour les requêtes DELETE
 */
export async function apiDelete<T>(endpoint: string): Promise<T> {
  const response = await apiCall(endpoint, { method: 'DELETE' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}
