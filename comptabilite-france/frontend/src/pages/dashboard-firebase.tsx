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

          <div className="mt-8 p-6 bg-blue-50 border-2 border-blue-300 rounded-lg text-center">
            <div className="text-6xl mb-4">💻</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Application Desktop Disponible
            </h2>
            <p className="text-gray-700 mb-6">
              Pour accéder à vos données comptables locales (SQLite), téléchargez l'application desktop Electron.
            </p>
            <p className="text-sm text-gray-600 mb-4">
              <strong>macOS</strong> : Comptabilite France.app<br/>
              <strong>Windows</strong> : Comptabilite France.exe<br/>
              <strong>Linux</strong> : Comptabilite France.AppImage
            </p>
            <div className="text-xs text-gray-500 mb-6">
              💡 L'application démarre automatiquement votre backend local avec SQLite
            </div>
            <button
              onClick={() => router.push('/telecharger')}
              className="w-full max-w-md mx-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-lg transition-all shadow-lg transform hover:scale-105"
            >
              📥 Télécharger l'application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
