import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import TopMenu from '../../components/TopMenu';
import { ecrituresApi, type Ecriture } from '../../api/ecritures';
import { journauxApi, type Journal } from '../../api/journaux';

export default function EcritureDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [ecriture, setEcriture] = useState<Ecriture | null>(null);
  const [loading, setLoading] = useState(true);
  const [journaux, setJournaux] = useState<Journal[]>([]);
  const [entrepriseId, setEntrepriseId] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedId = localStorage.getItem('currentEntrepriseId');
      if (savedId) {
        setEntrepriseId(Number(savedId));
      }
    }
  }, []);

  useEffect(() => {
    if (id) {
      loadEcriture();
    }
  }, [id]);

  useEffect(() => {
    if (entrepriseId) {
      loadJournaux(entrepriseId);
    }
  }, [entrepriseId]);

  const loadEcriture = async () => {
    setLoading(true);
    try {
      const data = await ecrituresApi.getOne(Number(id));
      setEcriture(data);
    } catch (err) {
      console.error('Erreur chargement écriture:', err);
    } finally {
      setLoading(false);
    }
  };

  const loadJournaux = async (id: number) => {
    try {
      const data = await journauxApi.findByEntreprise(id);
      setJournaux(data);
    } catch (err) {
      console.error('Erreur chargement journaux:', err);
    }
  };

  const getJournalName = (journalId: number) => {
    const journal = journaux.find(j => j.id === journalId);
    return journal ? `${journal.code} - ${journal.libelle}` : `Journal ${journalId}`;
  };

  const handleDelete = async () => {
    if (!ecriture?.id) return;
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette écriture ?')) return;

    try {
      await ecrituresApi.delete(ecriture.id);
      router.push('/ecritures');
    } catch (err) {
      console.error('Erreur suppression écriture:', err);
      alert('Erreur lors de la suppression');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Chargement...</p>
      </div>
    );
  }

  if (!ecriture) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <TopMenu />
        <div className="max-w-6xl mx-auto p-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Écriture introuvable</h2>
            <button
              onClick={() => router.push('/ecritures')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Retour à la liste
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalDebit = ecriture.lignes.reduce((sum, l) => sum + Number(l.debit), 0);
  const totalCredit = ecriture.lignes.reduce((sum, l) => sum + Number(l.credit), 0);
  const isBalanced = Math.abs(totalDebit - totalCredit) < 0.01;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <TopMenu />
      <div className="max-w-6xl mx-auto p-8">
        <button
          onClick={() => router.back()}
          className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
        >
          ← Retour
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* En-tête */}
          <div className="mb-6 pb-6 border-b flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Écriture #{ecriture.id}
              </h2>
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Journal :</span> {getJournalName(ecriture.journal_id)}
                </p>
                <p>
                  <span className="font-medium">Date :</span>{' '}
                  {new Date(ecriture.date_ecriture).toLocaleDateString('fr-FR')}
                </p>
                {ecriture.numero_piece && (
                  <p>
                    <span className="font-medium">N° Pièce :</span> {ecriture.numero_piece}
                  </p>
                )}
                {ecriture.date_creation && (
                  <p>
                    <span className="font-medium">Créée le :</span>{' '}
                    {new Date(ecriture.date_creation).toLocaleString('fr-FR')}
                  </p>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => router.push(`/saisie?edit=${ecriture.id}`)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                ✏️ Modifier
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                🗑️ Supprimer
              </button>
            </div>
          </div>

          {/* Libellé */}
          <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-sm font-medium text-gray-700 mb-1">Libellé de l'écriture</h3>
            <p className="text-gray-900">{ecriture.libelle}</p>
          </div>

          {/* Lignes d'écriture */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">Lignes d'écriture</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                      Compte
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                      Libellé
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                      Débit
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                      Crédit
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {ecriture.lignes.map((ligne, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm font-mono font-semibold text-blue-600">
                        <button
                          onClick={() => router.push(`/comptes/${ligne.numero_compte}`)}
                          className="hover:underline"
                        >
                          {ligne.numero_compte}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-700">{ligne.libelle_compte}</td>
                      <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                        {ligne.debit > 0 ? Number(ligne.debit).toFixed(2) : ''}
                      </td>
                      <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                        {ligne.credit > 0 ? Number(ligne.credit).toFixed(2) : ''}
                      </td>
                    </tr>
                  ))}
                  {/* Ligne de totaux */}
                  <tr className={`font-bold ${isBalanced ? 'bg-green-50' : 'bg-red-50'}`}>
                    <td colSpan={2} className={`px-4 py-3 text-sm ${isBalanced ? 'text-green-900' : 'text-red-900'}`}>
                      TOTAUX {!isBalanced && '⚠️ DÉSÉQUILIBRÉE'}
                    </td>
                    <td className={`px-4 py-3 text-sm text-right font-mono ${isBalanced ? 'text-green-900' : 'text-red-900'}`}>
                      {totalDebit.toFixed(2)} €
                    </td>
                    <td className={`px-4 py-3 text-sm text-right font-mono ${isBalanced ? 'text-green-900' : 'text-red-900'}`}>
                      {totalCredit.toFixed(2)} €
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Message d'équilibre */}
          {isBalanced ? (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 flex items-center gap-2">
                ✅ <span className="font-medium">Écriture équilibrée</span>
                <span className="text-sm">(Débit = Crédit = {totalDebit.toFixed(2)} €)</span>
              </p>
            </div>
          ) : (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 flex items-center gap-2">
                ⚠️ <span className="font-medium">Écriture déséquilibrée</span>
                <span className="text-sm">
                  (Différence : {Math.abs(totalDebit - totalCredit).toFixed(2)} €)
                </span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
