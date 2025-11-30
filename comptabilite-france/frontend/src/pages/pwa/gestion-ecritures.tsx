import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import PWANavbar from '../../components/PWANavbar';
import {
  getAllEntreprises,
  getAllExercices,
  getAllEcritures,
  deleteEcriture,
  clearEcritures,
} from '../../lib/storageAdapter';

export default function GestionEcrituresPWA() {
  const router = useRouter();
  const [entreprises, setEntreprises] = useState<any[]>([]);
  const [exercices, setExercices] = useState<any[]>([]);
  const [ecritures, setEcritures] = useState<any[]>([]);
  const [selectedEntrepriseId, setSelectedEntrepriseId] = useState<number | null>(null);
  const [selectedExerciceId, setSelectedExerciceId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (selectedEntrepriseId || selectedExerciceId) {
      loadEcritures();
    }
  }, [selectedEntrepriseId, selectedExerciceId]);

  async function loadData() {
    try {
      const [entreprisesData, exercicesData] = await Promise.all([
        getAllEntreprises(),
        getAllExercices()
      ]);
      setEntreprises(entreprisesData);
      setExercices(exercicesData);

      if (entreprisesData.length > 0) {
        setSelectedEntrepriseId(entreprisesData[0].id);
      }
    } catch (err) {
      console.error('Erreur chargement données:', err);
    }
  }

  async function loadEcritures() {
    setLoading(true);
    try {
      const allEcritures = await getAllEcritures();
      console.log('[Gestion Écritures] Total écritures dans IndexedDB:', allEcritures.length);
      console.log('[Gestion Écritures] Première écriture (structure):', allEcritures[0]);
      console.log('[Gestion Écritures] Entreprise sélectionnée:', selectedEntrepriseId);
      console.log('[Gestion Écritures] Exercice sélectionné:', selectedExerciceId);
      console.log('[Gestion Écritures] Exercices disponibles:', exercices);

      // Filtrer par entreprise/exercice
      let filtered = allEcritures;

      if (selectedExerciceId) {
        filtered = filtered.filter((e: any) => {
          const exId = e.exerciceId || e.exercice_id;
          console.log(`  Écriture ${e.id}: exerciceId=${exId}, match=${exId === selectedExerciceId}`);
          return exId === selectedExerciceId;
        });
      } else if (selectedEntrepriseId) {
        // Filtrer par exercices de l'entreprise
        const exercicesEntreprise = exercices.filter((ex: any) => {
          const entId = ex.entrepriseId || ex.entreprise_id;
          return entId === selectedEntrepriseId;
        });
        const exerciceIds = exercicesEntreprise.map((ex: any) => ex.id);
        console.log('[Gestion Écritures] Exercices de l\'entreprise:', exerciceIds);

        filtered = filtered.filter((e: any) => {
          const exId = e.exerciceId || e.exercice_id;
          const match = exerciceIds.includes(exId);
          console.log(`  Écriture ${e.id}: exerciceId=${exId}, match=${match}`);
          return match;
        });
      }

      console.log('[Gestion Écritures] Écritures après filtrage:', filtered.length);

      // Trier par date décroissante
      filtered.sort((a: any, b: any) => {
        const dateA = new Date(a.dateEcriture || a.date_ecriture || a.date);
        const dateB = new Date(b.dateEcriture || b.date_ecriture || b.date);
        return dateB.getTime() - dateA.getTime();
      });

      setEcritures(filtered);
    } catch (err) {
      console.error('Erreur chargement écritures:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Supprimer cette écriture ?')) return;

    try {
      await deleteEcriture(id);
      await loadEcritures();
      alert('Écriture supprimée');
    } catch (err) {
      console.error('Erreur suppression:', err);
      alert('Erreur lors de la suppression');
    }
  }

  async function handleClearAll() {
    const message = selectedExerciceId
      ? `Supprimer TOUTES les écritures de l'exercice sélectionné ?`
      : selectedEntrepriseId
      ? `Supprimer TOUTES les écritures de l'entreprise sélectionnée ?`
      : `Supprimer TOUTES les écritures de TOUTES les entreprises ?`;

    if (!confirm(message + '\n\nCette action est irréversible !')) return;

    try {
      if (selectedExerciceId || selectedEntrepriseId) {
        // Supprimer les écritures filtrées
        for (const ecriture of ecritures) {
          await deleteEcriture(ecriture.id);
        }
      } else {
        // Supprimer toutes les écritures
        await clearEcritures();
      }

      await loadEcritures();
      alert(`${ecritures.length} écriture(s) supprimée(s)`);
    } catch (err) {
      console.error('Erreur suppression:', err);
      alert('Erreur lors de la suppression');
    }
  }

  const exercicesFiltres = exercices.filter((ex: any) => {
    const entId = ex.entrepriseId || ex.entreprise_id;
    return !selectedEntrepriseId || entId === selectedEntrepriseId;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <PWANavbar />
      <div className="max-w-7xl mx-auto p-8 pt-24">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Gestion des Écritures</h2>

          {/* Filtres */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Entreprise
              </label>
              <select
                value={selectedEntrepriseId || ''}
                onChange={(e) => {
                  setSelectedEntrepriseId(e.target.value ? Number(e.target.value) : null);
                  setSelectedExerciceId(null);
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Toutes les entreprises</option>
                {entreprises.map((ent) => (
                  <option key={ent.id} value={ent.id}>
                    {ent.raison_sociale || ent.nom}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Exercice
              </label>
              <select
                value={selectedExerciceId || ''}
                onChange={(e) => setSelectedExerciceId(e.target.value ? Number(e.target.value) : null)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Tous les exercices</option>
                {exercicesFiltres.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    Exercice {ex.annee}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Stats */}
          <div className="mb-6 flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div>
              <p className="text-sm text-blue-600 mb-1">Total écritures</p>
              <p className="text-2xl font-bold text-blue-900">{ecritures.length}</p>
            </div>
            <button
              onClick={handleClearAll}
              disabled={ecritures.length === 0}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-400 font-semibold"
            >
              🗑️ Supprimer tout
            </button>
          </div>

          {/* Liste des écritures */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Chargement...</p>
            </div>
          ) : ecritures.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500">Aucune écriture trouvée</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                    <th className="px-4 py-3 text-left text-sm font-semibold">ID</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Date</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Libellé</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold">Compte</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold">Débit</th>
                    <th className="px-4 py-3 text-right text-sm font-semibold">Crédit</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Journal</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">N° Pièce</th>
                    <th className="px-4 py-3 text-center text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {ecritures.map((ecriture) => {
                    const date = new Date(ecriture.dateEcriture || ecriture.date_ecriture || ecriture.date);
                    const compte = ecriture.compteNumero || ecriture.compte_numero || ecriture.numeroCompte || ecriture.numero_compte || '-';
                    const debit = ecriture.debit || 0;
                    const credit = ecriture.credit || 0;
                    const journal = ecriture.journalCode || ecriture.journal_code || ecriture.journal || '-';
                    const numeroPiece = ecriture.numeroPiece || ecriture.numero_piece || ecriture.pieceRef || '-';

                    return (
                      <tr key={ecriture.id} className="hover:bg-blue-50 transition-colors">
                        <td className="px-4 py-3 text-sm text-gray-600 font-mono">
                          {ecriture.id}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {date.toLocaleDateString('fr-FR')}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {ecriture.libelle || '-'}
                        </td>
                        <td className="px-4 py-3 text-sm font-mono text-blue-600">
                          {compte}
                        </td>
                        <td className="px-4 py-3 text-sm text-right font-mono text-green-700">
                          {debit > 0 ? debit.toFixed(2) : '-'}
                        </td>
                        <td className="px-4 py-3 text-sm text-right font-mono text-red-700">
                          {credit > 0 ? credit.toFixed(2) : '-'}
                        </td>
                        <td className="px-4 py-3 text-sm text-center">
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {journal}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-center font-mono text-gray-600">
                          {numeroPiece}
                        </td>
                        <td className="px-4 py-3 text-center">
                          <button
                            onClick={() => handleDelete(ecriture.id)}
                            className="px-3 py-1 bg-red-100 text-red-700 text-xs rounded hover:bg-red-200"
                          >
                            Supprimer
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
