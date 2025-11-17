import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import TopMenu from '../../../components/TopMenu';
import { useEntreprise } from '../../../contexts/EntrepriseContext';
import { ecrituresApi, type Ecriture } from '../../../api/ecritures';
import { journauxApi, type Journal } from '../../../api/journaux';

interface EcritureParMois {
  mois: string; // "2025-01"
  ecritures: Ecriture[];
  totalDebit: number;
  totalCredit: number;
}

export default function JournalEcrituresPage() {
  const router = useRouter();
  const { code } = router.query;
  const { entreprise, exercice } = useEntreprise();
  const [journal, setJournal] = useState<Journal | null>(null);
  const [ecrituresParMois, setEcrituresParMois] = useState<EcritureParMois[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!entreprise || !exercice) {
      router.push('/selection-entreprise');
      return;
    }
    if (code) {
      loadData();
    }
  }, [entreprise, exercice, code]);

  const loadData = async () => {
    if (!entreprise || !exercice || !code) return;

    try {
      setLoading(true);

      // Charger le journal
      const journaux = await journauxApi.findByEntreprise(entreprise.id);
      const foundJournal = journaux.find(j => j.code === code);
      if (!foundJournal) {
        alert(`Journal ${code} non trouvé`);
        router.push('/journaux-list');
        return;
      }
      setJournal(foundJournal);

      // Charger toutes les écritures de l'exercice
      const ecritures = await ecrituresApi.getAll(entreprise.id, exercice.id);

      // Filtrer par journal
      const ecrituresJournal = ecritures.filter(e => e.journal.code === code);

      // Grouper par mois
      const grouped = groupByMonth(ecrituresJournal);
      setEcrituresParMois(grouped);
    } catch (err) {
      console.error('Erreur lors du chargement des écritures:', err);
      alert('Erreur lors du chargement des écritures');
    } finally {
      setLoading(false);
    }
  };

  const groupByMonth = (ecritures: Ecriture[]): EcritureParMois[] => {
    // Trier par date
    const sorted = [...ecritures].sort((a, b) =>
      new Date(a.date_ecriture).getTime() - new Date(b.date_ecriture).getTime()
    );

    // Grouper par mois
    const map = new Map<string, Ecriture[]>();
    sorted.forEach(ecriture => {
      const date = new Date(ecriture.date_ecriture);
      const mois = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;

      if (!map.has(mois)) {
        map.set(mois, []);
      }
      map.get(mois)!.push(ecriture);
    });

    // Convertir en tableau avec totaux
    return Array.from(map.entries()).map(([mois, ecritures]) => {
      let totalDebit = 0;
      let totalCredit = 0;

      ecritures.forEach(ecriture => {
        ecriture.lignes.forEach(ligne => {
          totalDebit += Number(ligne.debit) || 0;
          totalCredit += Number(ligne.credit) || 0;
        });
      });

      return {
        mois,
        ecritures,
        totalDebit,
        totalCredit,
      };
    });
  };

  const formatMois = (mois: string) => {
    const [year, month] = mois.split('-');
    const date = new Date(parseInt(year), parseInt(month) - 1);
    return date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' });
  };

  if (!entreprise || !exercice) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <TopMenu />
      <div className="max-w-7xl mx-auto p-8">
        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-4 mb-4">
              <button
                onClick={() => router.push('/journaux-list')}
                className="text-blue-600 hover:text-blue-800"
              >
                ← Retour
              </button>
              <h2 className="text-2xl font-bold text-gray-900">
                Écritures du journal {code}
              </h2>
            </div>
            <p className="text-gray-600">
              Entreprise : <span className="font-semibold">{entreprise.raison_sociale}</span>
              {journal && (
                <span className="ml-4">
                  Journal : <span className="font-semibold">{journal.libelle}</span>
                </span>
              )}
              {exercice && (
                <span className="ml-4">
                  Exercice : {new Date(exercice.date_debut).getFullYear()}
                </span>
              )}
            </p>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Chargement...</p>
            </div>
          ) : ecrituresParMois.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              Aucune écriture trouvée pour ce journal sur cet exercice
            </div>
          ) : (
            <div className="space-y-8">
              {/* Pour chaque mois */}
              {ecrituresParMois.map((groupe) => (
                <div key={groupe.mois} className="border border-gray-200 rounded-lg overflow-hidden">
                  {/* Header du mois */}
                  <div className="bg-blue-600 text-white px-6 py-3">
                    <h3 className="text-lg font-bold">
                      📅 {formatMois(groupe.mois)}
                    </h3>
                    <p className="text-sm text-blue-100">
                      {groupe.ecritures.length} écriture{groupe.ecritures.length > 1 ? 's' : ''} -
                      Débit: {groupe.totalDebit.toFixed(2)} € -
                      Crédit: {groupe.totalCredit.toFixed(2)} €
                    </p>
                  </div>

                  {/* Table des écritures */}
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Pièce</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Libellé</th>
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Compte</th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Débit</th>
                          <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Crédit</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {groupe.ecritures.map((ecriture) => (
                          ecriture.lignes.map((ligne, idx) => (
                            <tr key={`${ecriture.id}-${idx}`} className="hover:bg-blue-50">
                              {idx === 0 && (
                                <>
                                  <td rowSpan={ecriture.lignes.length} className="px-4 py-3 text-sm text-gray-700">
                                    {new Date(ecriture.date_ecriture).toLocaleDateString('fr-FR')}
                                  </td>
                                  <td rowSpan={ecriture.lignes.length} className="px-4 py-3 text-sm font-mono text-gray-700">
                                    {ecriture.numero_piece}
                                  </td>
                                  <td rowSpan={ecriture.lignes.length} className="px-4 py-3 text-sm text-gray-700">
                                    {ecriture.libelle}
                                  </td>
                                </>
                              )}
                              <td className="px-4 py-3 text-sm font-mono text-blue-600 font-semibold">
                                {ligne.numero_compte} - {ligne.libelle_compte}
                              </td>
                              <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                                {Number(ligne.debit) > 0 ? Number(ligne.debit).toFixed(2) : ''}
                              </td>
                              <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                                {Number(ligne.credit) > 0 ? Number(ligne.credit).toFixed(2) : ''}
                              </td>
                            </tr>
                          ))
                        ))}
                      </tbody>
                      <tfoot className="bg-gray-50 font-semibold">
                        <tr>
                          <td colSpan={4} className="px-4 py-3 text-right text-sm text-gray-700">
                            Total du mois :
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-blue-600 font-mono">
                            {groupe.totalDebit.toFixed(2)} €
                          </td>
                          <td className="px-4 py-3 text-right text-sm text-blue-600 font-mono">
                            {groupe.totalCredit.toFixed(2)} €
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              ))}

              {/* Total général */}
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
                <h3 className="text-lg font-bold text-blue-900 mb-2">
                  📊 Total général
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Nombre d'écritures</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {ecrituresParMois.reduce((sum, g) => sum + g.ecritures.length, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Débit</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {ecrituresParMois.reduce((sum, g) => sum + g.totalDebit, 0).toFixed(2)} €
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Crédit</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {ecrituresParMois.reduce((sum, g) => sum + g.totalCredit, 0).toFixed(2)} €
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
