import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../lib/firebase';

export default function ConfigurerBackendPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [configuring, setConfiguring] = useState(false);
  const [backendStatus, setBackendStatus] = useState<any>(null);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        router.push('/login-firebase');
        return;
      }
      setUser(currentUser);
      setLoading(false);
      // Charger le statut du backend
      checkBackendStatus();
    });

    return () => unsubscribe();
  }, [router]);

  const checkBackendStatus = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/config-backend/status');
      if (response.ok) {
        const data = await response.json();
        setBackendStatus(data);
      }
    } catch (err) {
      console.error('Backend local non accessible:', err);
    }
  };

  const configureBackend = async () => {
    if (!user?.uid) return;

    setConfiguring(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch('http://localhost:3001/api/config-backend/configure', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ firebaseUid: user.uid }),
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la configuration');
      }

      setSuccess(true);

      // Attendre 3 secondes que le backend redémarre
      setTimeout(() => {
        checkBackendStatus();
      }, 3000);

    } catch (err: any) {
      setError(err.message || 'Erreur lors de la configuration');
    } finally {
      setConfiguring(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">⚙️ Configuration du Backend</h1>
          <p className="text-gray-600 mb-8">
            Configurez votre backend local en un clic
          </p>

          {/* User Info */}
          <div className="mb-8 p-6 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl">
                👤
              </div>
              <div>
                <div className="text-sm opacity-90">Utilisateur connecté</div>
                <div className="text-xl font-semibold">{user?.email}</div>
                <div className="text-xs opacity-75 font-mono mt-1">UID: {user?.uid}</div>
              </div>
            </div>
          </div>

          {/* Backend Status */}
          {backendStatus && (
            <div className={`mb-8 p-6 rounded-lg border-2 ${
              backendStatus.configured && !backendStatus.isTestMode
                ? 'bg-green-50 border-green-300'
                : 'bg-yellow-50 border-yellow-300'
            }`}>
              <h3 className="font-semibold text-gray-800 mb-3">📊 Statut du Backend Local</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Statut:</span>
                  <span className={`font-semibold ${
                    backendStatus.configured && !backendStatus.isTestMode
                      ? 'text-green-600'
                      : 'text-yellow-600'
                  }`}>
                    {backendStatus.configured && !backendStatus.isTestMode
                      ? '✅ Configuré'
                      : '⚠️ Configuration requise'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">User ID:</span>
                  <span className="font-mono text-xs text-gray-700">{backendStatus.userId}</span>
                </div>
                {backendStatus.isTestMode && (
                  <div className="mt-3 p-3 bg-yellow-100 rounded text-yellow-800 text-xs">
                    ⚠️ Le backend utilise encore le mode test. Configurez-le avec votre Firebase UID.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Configuration Button */}
          <div className="mb-8">
            <button
              onClick={configureBackend}
              disabled={configuring || success}
              className={`w-full py-4 px-6 rounded-lg font-semibold text-white text-lg shadow-lg transition-all ${
                configuring
                  ? 'bg-gray-400 cursor-not-allowed'
                  : success
                  ? 'bg-green-600'
                  : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transform hover:scale-105'
              }`}
            >
              {configuring ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Configuration en cours...
                </div>
              ) : success ? (
                '✅ Configuration réussie !'
              ) : (
                '🚀 Configurer le Backend en 1 clic'
              )}
            </button>
          </div>

          {/* Success Message */}
          {success && (
            <div className="mb-8 p-6 bg-green-50 border-2 border-green-300 rounded-lg">
              <h3 className="font-semibold text-green-800 mb-2">✅ Configuration réussie !</h3>
              <p className="text-green-700 text-sm mb-3">
                Votre backend local a été configuré avec votre Firebase UID. Le backend redémarre automatiquement.
              </p>
              <div className="text-xs text-green-600">
                Une fois redémarré, votre backend se connectera automatiquement à Railway avec votre identifiant.
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-6 bg-red-50 border-2 border-red-300 rounded-lg">
              <h3 className="font-semibold text-red-800 mb-2">❌ Erreur</h3>
              <p className="text-red-700 text-sm">{error}</p>
              <div className="mt-3 text-xs text-red-600">
                Assurez-vous que le backend local tourne sur http://localhost:3001
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="font-semibold text-gray-800 mb-3">📖 Comment ça marche ?</h3>
            <ol className="space-y-2 text-sm text-gray-700">
              <li>1️⃣ Cliquez sur "Configurer le Backend en 1 clic"</li>
              <li>2️⃣ Votre Firebase UID est automatiquement envoyé au backend local</li>
              <li>3️⃣ Le fichier .env est mis à jour avec votre UID</li>
              <li>4️⃣ Le backend redémarre automatiquement</li>
              <li>5️⃣ Votre backend se connecte à Railway avec votre identifiant</li>
            </ol>
            <div className="mt-4 p-3 bg-blue-50 rounded text-xs text-blue-800">
              💡 <strong>Note:</strong> Le backend local doit être en cours d'exécution (npm run start:dev) pour que cette configuration fonctionne.
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 flex gap-4">
            <button
              onClick={() => router.push('/dashboard-firebase')}
              className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold"
            >
              ← Retour au dashboard
            </button>
            <button
              onClick={checkBackendStatus}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
            >
              🔄 Vérifier le statut
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
