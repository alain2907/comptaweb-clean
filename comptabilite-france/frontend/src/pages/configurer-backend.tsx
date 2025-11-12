import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../lib/firebase';

export default function ConfigurerBackendPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        router.push('/login-firebase');
        return;
      }
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);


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
          <h1 className="text-3xl font-bold text-gray-800 mb-2">🖥️ Application Desktop Requise</h1>

          <div className="mb-8 p-8 bg-blue-50 border-2 border-blue-300 rounded-lg text-center">
            <div className="text-6xl mb-4">💻</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Cette fonctionnalité est réservée à l'application desktop
            </h2>
            <p className="text-gray-700 mb-6">
              La configuration du backend local n'est disponible que dans l'application Electron (macOS, Windows, Linux).
            </p>
            <p className="text-sm text-gray-600">
              L'application web (Vercel) utilise uniquement le backend cloud Railway.
            </p>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-gray-800 mb-3">📖 Architecture SaaS Hybride</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start gap-2">
                <span className="text-xl">🌐</span>
                <div>
                  <strong>Version Web (Vercel):</strong> Frontend cloud → Backend cloud (Railway)
                </div>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-xl">💻</span>
                <div>
                  <strong>Version Desktop (Electron):</strong> Frontend local → Backend local (SQLite) → Backend cloud (Railway)
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => router.push('/dashboard-firebase')}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all font-semibold text-lg shadow-lg"
            >
              ← Retour au dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
