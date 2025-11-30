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

          {/* Liste des écritures - Vue Excel complète */}
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500">Chargement...</p>
            </div>
          ) : ecritures.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-500">Aucune écriture trouvée</p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-gray-300 rounded-lg">
              <table className="w-full text-xs border-collapse" style={{ minWidth: '1800px' }}>
                <thead>
                  <tr className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500 sticky left-0 bg-blue-600 z-10">ID</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Exercice ID</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Date</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Journal</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">N° Pièce</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500 min-w-[200px]">Libellé</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Compte</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500 min-w-[150px]">Libellé Compte</th>
                    <th className="px-2 py-2 text-right font-semibold border-r border-blue-500">Débit</th>
                    <th className="px-2 py-2 text-right font-semibold border-r border-blue-500">Crédit</th>
                    <th className="px-2 py-2 text-right font-semibold border-r border-blue-500">Montant</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Type TVA</th>
                    <th className="px-2 py-2 text-right font-semibold border-r border-blue-500">Taux TVA</th>
                    <th className="px-2 py-2 text-right font-semibold border-r border-blue-500">Montant HT</th>
                    <th className="px-2 py-2 text-right font-semibold border-r border-blue-500">Montant TVA</th>
                    <th className="px-2 py-2 text-right font-semibold border-r border-blue-500">Montant TTC</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Sens</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Lettrage</th>
                    <th className="px-2 py-2 text-left font-semibold border-r border-blue-500">Date Création</th>
                    <th className="px-2 py-2 text-center font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {ecritures.map((ecriture, idx) => {
                    // Support both camelCase and snake_case
                    const id = ecriture.id;
                    const exerciceId = ecriture.exerciceId || ecriture.exercice_id || '-';
                    const date = ecriture.dateEcriture || ecriture.date_ecriture || ecriture.date || '';
                    const journal = ecriture.journalCode || ecriture.journal_code || ecriture.journal || '-';
                    const numeroPiece = ecriture.numeroPiece || ecriture.numero_piece || ecriture.pieceRef || '-';
                    const libelle = ecriture.libelle || '-';
                    const compte = ecriture.compteNumero || ecriture.compte_numero || ecriture.numeroCompte || ecriture.numero_compte || '-';
                    const libelleCompte = ecriture.libelleCompte || ecriture.libelle_compte || '-';
                    const debit = ecriture.debit || 0;
                    const credit = ecriture.credit || 0;
                    const montant = ecriture.montant || debit || credit || 0;
                    const typeTva = ecriture.typeTva || ecriture.type_tva || '-';
                    const tauxTva = ecriture.tauxTva || ecriture.taux_tva || 0;
                    const montantHT = ecriture.montantHT || ecriture.montant_ht || 0;
                    const montantTVA = ecriture.montantTVA || ecriture.montant_tva || 0;
                    const montantTTC = ecriture.montantTTC || ecriture.montant_ttc || 0;
                    const sens = ecriture.sens || (debit > 0 ? 'D' : credit > 0 ? 'C' : '-');
                    const lettrage = ecriture.lettrage || '-';
                    const dateCreation = ecriture.dateCreation || ecriture.date_creation || ecriture.createdAt || '-';

                    const rowBg = idx % 2 === 0 ? 'bg-white' : 'bg-gray-50';

                    return (
                      <tr key={id} className={`${rowBg} hover:bg-blue-50 border-b border-gray-200`}>
                        <td className="px-2 py-2 font-mono text-gray-700 border-r border-gray-200 sticky left-0 bg-inherit font-semibold">
                          {id}
                        </td>
                        <td className="px-2 py-2 font-mono text-gray-600 border-r border-gray-200">
                          {exerciceId}
                        </td>
                        <td className="px-2 py-2 whitespace-nowrap border-r border-gray-200">
                          {date ? new Date(date).toLocaleDateString('fr-FR') : '-'}
                        </td>
                        <td className="px-2 py-2 border-r border-gray-200">
                          <span className="px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded font-mono">
                            {journal}
                          </span>
                        </td>
                        <td className="px-2 py-2 font-mono text-gray-600 border-r border-gray-200">
                          {numeroPiece}
                        </td>
                        <td className="px-2 py-2 border-r border-gray-200 text-gray-800">
                          {libelle}
                        </td>
                        <td className="px-2 py-2 font-mono text-blue-600 font-semibold border-r border-gray-200">
                          {compte}
                        </td>
                        <td className="px-2 py-2 text-gray-700 border-r border-gray-200">
                          {libelleCompte}
                        </td>
                        <td className="px-2 py-2 text-right font-mono border-r border-gray-200">
                          {debit > 0 ? <span className="text-green-700 font-semibold">{debit.toFixed(2)} €</span> : '-'}
                        </td>
                        <td className="px-2 py-2 text-right font-mono border-r border-gray-200">
                          {credit > 0 ? <span className="text-red-700 font-semibold">{credit.toFixed(2)} €</span> : '-'}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-gray-700 border-r border-gray-200">
                          {montant > 0 ? `${montant.toFixed(2)} €` : '-'}
                        </td>
                        <td className="px-2 py-2 border-r border-gray-200">
                          {typeTva !== '-' ? (
                            <span className="px-1.5 py-0.5 bg-purple-100 text-purple-800 rounded text-xs">
                              {typeTva}
                            </span>
                          ) : '-'}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-gray-600 border-r border-gray-200">
                          {tauxTva > 0 ? `${tauxTva}%` : '-'}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-gray-600 border-r border-gray-200">
                          {montantHT > 0 ? `${montantHT.toFixed(2)} €` : '-'}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-gray-600 border-r border-gray-200">
                          {montantTVA > 0 ? `${montantTVA.toFixed(2)} €` : '-'}
                        </td>
                        <td className="px-2 py-2 text-right font-mono text-gray-600 border-r border-gray-200">
                          {montantTTC > 0 ? `${montantTTC.toFixed(2)} €` : '-'}
                        </td>
                        <td className="px-2 py-2 text-center font-mono border-r border-gray-200">
                          <span className={`px-2 py-0.5 rounded font-semibold ${
                            sens === 'D' ? 'bg-green-100 text-green-800' :
                            sens === 'C' ? 'bg-red-100 text-red-800' :
                            'bg-gray-100 text-gray-600'
                          }`}>
                            {sens}
                          </span>
                        </td>
                        <td className="px-2 py-2 font-mono text-gray-600 border-r border-gray-200">
                          {lettrage}
                        </td>
                        <td className="px-2 py-2 text-xs text-gray-500 whitespace-nowrap border-r border-gray-200">
                          {dateCreation !== '-' ? new Date(dateCreation).toLocaleString('fr-FR') : '-'}
                        </td>
                        <td className="px-2 py-2 text-center">
                          <button
                            onClick={() => handleDelete(id)}
                            className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded hover:bg-red-200 font-semibold"
                          >
                            ✕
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
