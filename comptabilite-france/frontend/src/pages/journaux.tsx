import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import TopMenu from '../components/TopMenu';
import { journauxApi, type Journal } from '../api/journaux';
import { useEntreprise } from '../contexts/EntrepriseContext';

export default function JournauxPage() {
  const router = useRouter();
  const { entreprise } = useEntreprise();
  const [journaux, setJournaux] = useState<Journal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!entreprise) {
      router.push('/selection-entreprise');
    } else {
      loadJournaux();
    }
  }, [entreprise, router]);

  const loadJournaux = async () => {
    if (!entreprise) return;

    setLoading(true);
    setError(null);
    try {
      const data = await journauxApi.findByEntreprise(entreprise.id);
      setJournaux(data);
    } catch (err: any) {
      console.error('Erreur chargement journaux:', err);
      setError(err.message || 'Erreur lors du chargement des journaux');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce journal ?')) return;

    try {
      await journauxApi.delete(id);
      setJournaux(journaux.filter(j => j.id !== id));
    } catch (err: any) {
      console.error('Erreur suppression journal:', err);
      alert('Erreur lors de la suppression: ' + (err.response?.data?.message || err.message));
    }
  };

  if (!entreprise) return null;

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
      <div className="max-w-7xl mx-auto p-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Gestion des journaux</h2>
              <p className="text-gray-600">
                Entreprise : <span className="font-semibold">{entreprise.raison_sociale}</span>
              </p>
            </div>
            <button
              onClick={() => router.push('/journaux/nouveau')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              + Nouveau journal
            </button>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-800 rounded-lg">
              {error}
            </div>
          )}

          {journaux.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">Aucun journal défini pour cette entreprise</p>
              <button
                onClick={() => router.push('/journaux/nouveau')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Créer le premier journal
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-100 border-b-2 border-gray-300">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Code</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Libellé</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Statut</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Date de création</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {journaux.map((journal) => (
                    <tr key={journal.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono font-semibold text-blue-600">
                        {journal.code}
                      </td>
                      <td className="px-4 py-3 text-gray-900">
                        {journal.libelle}
                      </td>
                      <td className="px-4 py-3 text-center">
                        {journal.actif ? (
                          <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded">
                            Actif
                          </span>
                        ) : (
                          <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded">
                            Inactif
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-gray-600 text-sm">
                        {new Date(journal.date_creation).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => router.push(`/journaux/${journal.id}`)}
                            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                          >
                            Modifier
                          </button>
                          <button
                            onClick={() => handleDelete(journal.id!)}
                            className="text-sm text-red-600 hover:text-red-800 font-medium"
                          >
                            Supprimer
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
