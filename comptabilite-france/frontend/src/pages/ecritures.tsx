import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import TopMenu from '../components/TopMenu';
import { ecrituresApi, type Ecriture } from '../api/ecritures';
import { useEntreprise } from '../contexts/EntrepriseContext';

export default function EcrituresPage() {
  const router = useRouter();
  const { entreprise, exercice } = useEntreprise();
  const [ecritures, setEcritures] = useState<Ecriture[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterJournal, setFilterJournal] = useState<string>('');

  useEffect(() => {
    if (!entreprise) {
      router.push('/selection-entreprise');
    }
  }, [entreprise, router]);

  useEffect(() => {
    if (entreprise && exercice) {
      loadEcritures();
    }
  }, [entreprise, exercice]);

  const loadEcritures = async () => {
    if (!entreprise || !exercice) return;

    setLoading(true);
    try {
      const data = await ecrituresApi.getAll(entreprise.id, exercice.id);
      setEcritures(data);
    } catch (err) {
      console.error('Erreur chargement écritures:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette écriture ?')) return;

    try {
      await ecrituresApi.delete(id);
      setEcritures(ecritures.filter(e => e.id !== id));
    } catch (err) {
      console.error('Erreur suppression écriture:', err);
      alert('Erreur lors de la suppression');
    }
  };

  const handleDeleteAll = async () => {
    if (!entreprise || !exercice) return;
    if (!confirm(`Êtes-vous sûr de vouloir supprimer TOUTES les écritures de cet exercice ? Cette action est irréversible.`)) return;

    try {
      const result = await ecrituresApi.deleteAll(entreprise.id, exercice.id);
      alert(result.message);
      loadEcritures();
    } catch (err) {
      console.error('Erreur suppression écritures:', err);
      alert('Erreur lors de la suppression');
    }
  };

  const getJournalName = (journalId: number) => {
    const journaux: { [key: number]: string } = {
      1: 'AC - Achats',
      2: 'VE - Ventes',
      3: 'BQ - Banque',
      4: 'CA - Caisse',
      5: 'OD - Opérations Diverses'
    };
    return journaux[journalId] || `Journal ${journalId}`;
  };

  // Filtrage des écritures
  const filteredEcritures = ecritures.filter(ecriture => {
    const matchSearch = searchTerm === '' ||
      ecriture.libelle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ecriture.numero_piece?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ecriture.lignes.some(l => l.numero_compte.includes(searchTerm) || l.libelle_compte.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchJournal = filterJournal === '' || ecriture.journal_id === Number(filterJournal);

    return matchSearch && matchJournal;
  });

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
        <button
          onClick={() => router.push(`/dashboard/${entreprise.id}`)}
          className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
        >
          ← Retour au dashboard
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Liste des écritures</h2>
            <p className="text-gray-600">
              Entreprise : <span className="font-semibold">{entreprise.raison_sociale}</span>
            </p>
          </div>

          {/* Filtres */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Journal
              </label>
              <select
                value={filterJournal}
                onChange={(e) => setFilterJournal(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Tous les journaux</option>
                <option value="1">AC - Achats</option>
                <option value="2">VE - Ventes</option>
                <option value="3">BQ - Banque</option>
                <option value="4">CA - Caisse</option>
                <option value="5">OD - Opérations Diverses</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Rechercher
              </label>
              <input
                type="text"
                placeholder="Libellé, compte, N° pièce..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="mb-6 flex gap-4">
            <button
              onClick={() => router.push('/saisie')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              + Nouvelle écriture
            </button>
            {ecritures.length > 0 && (
              <button
                onClick={handleDeleteAll}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Supprimer toutes les écritures
              </button>
            )}
          </div>

          {/* Liste des écritures */}
          {filteredEcritures.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">
                {searchTerm || filterJournal ? 'Aucune écriture trouvée avec ces critères' : 'Aucune écriture pour cet exercice'}
              </p>
              <button
                onClick={() => router.push('/saisie')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Créer la première écriture
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm text-gray-600">
                {filteredEcritures.length} écriture{filteredEcritures.length > 1 ? 's' : ''} trouvée{filteredEcritures.length > 1 ? 's' : ''}
              </p>

              {filteredEcritures.map((ecriture) => {
                const totalDebit = ecriture.lignes.reduce((sum, l) => sum + Number(l.debit), 0);
                const totalCredit = ecriture.lignes.reduce((sum, l) => sum + Number(l.credit), 0);

                return (
                  <div key={ecriture.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center flex-wrap gap-2 mb-2">
                          <span className="px-2 py-1 text-xs font-semibold text-blue-700 bg-blue-100 rounded">
                            {getJournalName(ecriture.journal_id)}
                          </span>
                          <span className="px-2 py-1 text-xs text-gray-700 bg-gray-100 rounded">
                            📅 {new Date(ecriture.date_ecriture).toLocaleDateString('fr-FR')}
                          </span>
                          {ecriture.numero_piece && (
                            <span className="px-2 py-1 text-xs text-gray-700 bg-gray-100 rounded">
                              📄 N° {ecriture.numero_piece}
                            </span>
                          )}
                        </div>
                        <h3 className="font-semibold text-gray-900 mb-2">{ecriture.libelle}</h3>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => router.push(`/ecritures/${ecriture.id}`)}
                          className="text-sm text-blue-600 hover:text-blue-800"
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => handleDelete(ecriture.id!)}
                          className="text-sm text-red-600 hover:text-red-800"
                        >
                          Supprimer
                        </button>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Date</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">N° Pièce</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Compte</th>
                            <th className="px-3 py-2 text-left text-xs font-medium text-gray-500">Libellé</th>
                            <th className="px-3 py-2 text-right text-xs font-medium text-gray-500">Débit</th>
                            <th className="px-3 py-2 text-right text-xs font-medium text-gray-500">Crédit</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {ecriture.lignes.map((ligne, idx) => (
                            <tr key={idx}>
                              <td className="px-3 py-2 text-xs text-gray-600">
                                {idx === 0 ? new Date(ecriture.date_ecriture).toLocaleDateString('fr-FR') : ''}
                              </td>
                              <td className="px-3 py-2 text-xs text-gray-600">
                                {idx === 0 && ecriture.numero_piece ? ecriture.numero_piece : ''}
                              </td>
                              <td className="px-3 py-2 font-mono text-xs">{ligne.numero_compte}</td>
                              <td className="px-3 py-2 text-xs">{ligne.libelle_compte}</td>
                              <td className="px-3 py-2 text-right font-mono text-xs">
                                {ligne.debit > 0 ? ligne.debit.toFixed(2) : ''}
                              </td>
                              <td className="px-3 py-2 text-right font-mono text-xs">
                                {ligne.credit > 0 ? ligne.credit.toFixed(2) : ''}
                              </td>
                            </tr>
                          ))}
                          <tr className="bg-blue-50 font-semibold">
                            <td colSpan={4} className="px-3 py-2 text-xs">Total</td>
                            <td className="px-3 py-2 text-right font-mono text-xs">{totalDebit.toFixed(2)} €</td>
                            <td className="px-3 py-2 text-right font-mono text-xs">{totalCredit.toFixed(2)} €</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
