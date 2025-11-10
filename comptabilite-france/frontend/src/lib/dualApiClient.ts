import { auth } from './firebase.client';

// URLs des backends
const isDev = process.env.NODE_ENV !== 'production';
const LOCAL_API_URL = process.env.NEXT_PUBLIC_API_URL || (isDev ? 'http://localhost:3001/api' : '');
const CLOUD_API_URL = process.env.NEXT_PUBLIC_CLOUD_API_URL || 'https://marvelous-joy-production.up.railway.app/api';

// Mode de fonctionnement : 'local' ou 'proxy'
// En local: accès direct au backend SQLite (localhost:3001)
// En proxy: accès via Railway qui relay vers backend local via WebSocket
// En production, TOUJOURS utiliser le mode proxy sauf si explicitement défini
const API_MODE = process.env.NEXT_PUBLIC_API_MODE || (isDev ? 'local' : 'proxy');

// Debug logs (à supprimer après vérification)
if (typeof window !== 'undefined') {
  console.log('[DualApiClient] Configuration:', {
    NODE_ENV: process.env.NODE_ENV,
    isDev,
    API_MODE,
    NEXT_PUBLIC_API_MODE: process.env.NEXT_PUBLIC_API_MODE,
    LOCAL_API_URL,
    CLOUD_API_URL
  });
}

// userId pour le mode proxy (sera récupéré depuis le contexte utilisateur en prod)
const getUserId = () => {
  // TODO: Récupérer depuis le contexte utilisateur Firebase
  return 'test-user-1';
};

/**
 * Ajoute userId aux paramètres de requête si en mode proxy
 */
function addUserIdToUrl(url: string): string {
  if (API_MODE !== 'proxy') return url;

  const userId = getUserId();
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}userId=${userId}`;
}

/**
 * Client API dual pour gérer les deux backends :
 * - Backend local (SQLite) : données comptables
 * - Backend cloud (Railway) : authentification/licences
 */

/**
 * Wrapper pour appeler le backend LOCAL (SQLite) ou PROXY selon le mode
 */
export async function localApiCall(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const user = auth?.currentUser;
  const token = user ? await user.getIdToken() : null;

  const headers: HeadersInit = {
    ...(options.headers || {}),
  };

  // Ne pas définir Content-Type pour FormData (le navigateur le fait automatiquement)
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  // En mode proxy, on passe par Railway
  if (API_MODE === 'proxy') {
    // Transformer l'endpoint pour passer par le proxy
    // Ex: /entreprises -> /proxy/entreprises?userId=xxx
    const proxyEndpoint = endpoint.startsWith('/') ? `/proxy${endpoint}` : `/proxy/${endpoint}`;
    const url = addUserIdToUrl(`${CLOUD_API_URL}${proxyEndpoint}`);

    return fetch(url, {
      ...options,
      headers,
    });
  }

  // En mode local, accès direct
  const url = endpoint.startsWith('http') ? endpoint : `${LOCAL_API_URL}${endpoint}`;

  return fetch(url, {
    ...options,
    headers,
  });
}

/**
 * Wrapper pour appeler le backend CLOUD (Railway)
 */
export async function cloudApiCall(
  endpoint: string,
  options: RequestInit = {}
): Promise<Response> {
  const user = auth?.currentUser;
  const token = user ? await user.getIdToken() : null;

  const headers: HeadersInit = {
    ...(options.headers || {}),
  };

  // Ne pas définir Content-Type pour FormData (le navigateur le fait automatiquement)
  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const url = endpoint.startsWith('http') ? endpoint : `${CLOUD_API_URL}${endpoint}`;

  return fetch(url, {
    ...options,
    headers,
  });
}

// ============= HELPERS BACKEND LOCAL (SQLite) =============

export async function localApiGet<T>(endpoint: string): Promise<T> {
  console.log('[localApiGet] Appel', { endpoint, API_MODE });
  const response = await localApiCall(endpoint, { method: 'GET' });
  console.log('[localApiGet] Réponse reçue', {
    endpoint,
    status: response.status,
    ok: response.ok,
    url: response.url
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  const data = await response.json();
  console.log('[localApiGet] Data parsée', { endpoint, dataType: typeof data, isArray: Array.isArray(data), length: Array.isArray(data) ? data.length : 'N/A' });
  return data;
}

export async function localApiPost<T>(endpoint: string, data: any): Promise<T> {
  const response = await localApiCall(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function localApiPut<T>(endpoint: string, data: any): Promise<T> {
  const response = await localApiCall(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function localApiPatch<T>(endpoint: string, data: any): Promise<T> {
  const response = await localApiCall(endpoint, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function localApiDelete<T>(endpoint: string): Promise<T> {
  const response = await localApiCall(endpoint, { method: 'DELETE' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

// ============= HELPERS BACKEND CLOUD (Railway) =============

export async function cloudApiGet<T>(endpoint: string): Promise<T> {
  const response = await cloudApiCall(endpoint, { method: 'GET' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function cloudApiPost<T>(endpoint: string, data: any): Promise<T> {
  const response = await cloudApiCall(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function cloudApiPut<T>(endpoint: string, data: any): Promise<T> {
  const response = await cloudApiCall(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function cloudApiPatch<T>(endpoint: string, data: any): Promise<T> {
  const response = await cloudApiCall(endpoint, {
    method: 'PATCH',
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export async function cloudApiDelete<T>(endpoint: string): Promise<T> {
  const response = await cloudApiCall(endpoint, { method: 'DELETE' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

// ============= COMPATIBILITÉ ANCIENNE API =============
// Par défaut, apiCall pointe vers le backend LOCAL (SQLite)
export const apiCall = localApiCall;
export const apiGet = localApiGet;
export const apiPost = localApiPost;
export const apiPut = localApiPut;
export const apiDelete = localApiDelete;
