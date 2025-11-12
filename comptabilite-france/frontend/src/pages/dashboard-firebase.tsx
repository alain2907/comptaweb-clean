import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';

interface UserData {
  user: {
    id: string;
    email: string;
    firebase_uid: string;
  };
  license: {
    status: string;
    plan: string;
    expiresAt: string;
  } | null;
}

export default function DashboardFirebase() {
  const router = useRouter();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        router.push('/login-firebase');
        setLoading(false);
        return;
      }

      try {
        const idToken = await user.getIdToken();

        // Appeler le backend pour récupérer les données utilisateur
        const response = await fetch(`${process.env.NEXT_PUBLIC_CLOUD_API_URL || 'https://marvelous-joy-production.up.railway.app/api'}/firebase-auth/me`, {
          headers: {
            'Authorization': `Bearer ${idToken}`,
          },
        });

        if (!response.ok) {
          throw new Error('Erreur lors de la récupération des données');
        }

        const data = await response.json();
        setUserData(data);
      } catch (error) {
        console.error('Error fetching user data:', error);
        router.push('/login-firebase');
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('firebase_user');
      localStorage.removeItem('firebase_token');
      router.push('/login-firebase');
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  if (!userData) {
    return null;
  }

  const licenseExpired = userData.license && new Date(userData.license.expiresAt) < new Date();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">🔥 Dashboard Firebase</h1>
              <p className="text-gray-600 mt-2">Bienvenue dans votre espace</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Déconnexion
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Informations utilisateur */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">👤 Utilisateur</h2>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-gray-600">Email:</span>
                  <p className="font-medium text-gray-800">{userData.user.email}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">ID:</span>
                  <p className="font-mono text-xs text-gray-600">{userData.user.id}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Firebase UID:</span>
                  <p className="font-mono text-xs text-gray-600">{userData.user.firebase_uid}</p>
                </div>
              </div>
            </div>

            {/* Informations licence */}
            <div className={`border rounded-lg p-6 ${licenseExpired ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'}`}>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">📜 Licence</h2>
              {userData.license ? (
                <div className="space-y-2">
                  <div>
                    <span className="text-sm text-gray-600">Plan:</span>
                    <p className="font-medium text-gray-800 uppercase">{userData.license.plan}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Statut:</span>
                    <p className="font-medium text-gray-800 uppercase">{userData.license.status}</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Expire le:</span>
                    <p className={`font-medium ${licenseExpired ? 'text-red-600' : 'text-gray-800'}`}>
                      {new Date(userData.license.expiresAt).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  {licenseExpired && (
                    <div className="mt-4 bg-red-100 border border-red-300 rounded p-3">
                      <p className="text-sm text-red-800 font-medium">⚠️ Votre licence a expiré</p>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-gray-600">Aucune licence active</p>
              )}
            </div>
          </div>

          <div className="mt-8 p-6 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">✅ Authentification Firebase</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>✓ Authentification réussie avec Firebase Auth</li>
              <li>✓ Token Firebase vérifié par le backend</li>
              <li>✓ Utilisateur créé/synchronisé dans PostgreSQL</li>
              <li>✓ Licence générée automatiquement (30 jours trial)</li>
            </ul>
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-white mb-3">🏢 Gestion des entreprises</h3>
              <p className="text-blue-100 mb-4 text-sm">
                Accédez à vos entreprises et exercices comptables
              </p>
              <button
                onClick={() => router.push('/selection-entreprise')}
                className="w-full bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition shadow-md"
              >
                Gérer mes entreprises
              </button>
            </div>

            <div className="p-6 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-lg">
              <h3 className="text-xl font-semibold text-white mb-3">⚙️ Configuration Backend</h3>
              <p className="text-purple-100 mb-4 text-sm">
                Configurez votre backend local en 1 clic
              </p>
              <button
                onClick={() => router.push('/configurer-backend')}
                className="w-full bg-white text-purple-600 hover:bg-purple-50 px-6 py-3 rounded-lg font-semibold transition shadow-md"
              >
                Configurer mon backend
              </button>
            </div>
          </div>

          <div className="mt-6 text-center">
            <a href="/login" className="text-sm text-gray-600 hover:text-gray-800">
              ← Retour au login JWT classique
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
