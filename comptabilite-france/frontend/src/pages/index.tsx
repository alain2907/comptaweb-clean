import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { entreprisesApi, type Entreprise } from '../api/entreprises';
import TopMenu from '../components/TopMenu';

export default function HomePage() {
  const router = useRouter();
  const [entreprises, setEntreprises] = useState<Entreprise[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEntreprises();
  }, []);

  const loadEntreprises = async () => {
    try {
      const data = await entreprisesApi.getAll();
      setEntreprises(data);
    } catch (err) {
      console.error('Erreur chargement entreprises:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <TopMenu />
      <div className="flex items-center justify-center p-8 min-h-[calc(100vh-52px)]">
        <div className="max-w-4xl w-full">
        {/* En-tête de bienvenue */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Comptabilité France
          </h1>
          <p className="text-xl text-gray-600">
            Gestion comptable française conforme au Plan Comptable Général
          </p>
        </div>

        {/* Carte principale */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Bienvenue
          </h2>

          {/* Boutons d'action */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Créer un nouveau dossier */}
            <button
              onClick={() => router.push('/entreprises')}
              className="group relative overflow-hidden bg-gradient-to-br from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-xl p-8 shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative z-10">
                <div className="text-5xl mb-4">📊</div>
                <h3 className="text-2xl font-bold mb-2">Créer un dossier</h3>
                <p className="text-blue-100">
                  Créer un nouveau dossier de comptabilité
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>

            {/* Choisir un dossier existant */}
            <button
              onClick={() => router.push('/liste')}
              className="group relative overflow-hidden bg-gradient-to-br from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white rounded-xl p-8 shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <div className="relative z-10">
                <div className="text-5xl mb-4">📂</div>
                <h3 className="text-2xl font-bold mb-2">Choisir un dossier</h3>
                <p className="text-green-100">
                  {entreprises.length > 0
                    ? `${entreprises.length} dossier${entreprises.length > 1 ? 's' : ''} disponible${entreprises.length > 1 ? 's' : ''}`
                    : 'Accéder à vos dossiers existants'
                  }
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>

          {/* Fonctionnalités */}
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
              Fonctionnalités principales
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4">
                <div className="text-3xl mb-2">✏️</div>
                <p className="text-sm text-gray-600 font-medium">Saisie rapide</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">📋</div>
                <p className="text-sm text-gray-600 font-medium">Écritures</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">⚖️</div>
                <p className="text-sm text-gray-600 font-medium">Balance</p>
              </div>
              <div className="text-center p-4">
                <div className="text-3xl mb-2">📖</div>
                <p className="text-sm text-gray-600 font-medium">Grand livre</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pied de page */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Application de comptabilité française conforme aux normes PCG</p>
          <p className="mt-2">Multi-entreprise • Multi-exercice • Import FEC</p>
        </div>
        </div>
      </div>
    </div>
  );
}
