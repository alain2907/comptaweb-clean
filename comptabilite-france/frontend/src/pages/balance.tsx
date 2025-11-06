import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import TopMenu from '../components/TopMenu';
import { ecrituresApi, type Ecriture } from '../api/ecritures';
import { entreprisesApi, type Entreprise } from '../api/entreprises';
import { comptesApi, type Compte } from '../api/comptes';

interface LigneBalance {
  numero_compte: string;
  libelle: string;
  debitTotal: number;
  creditTotal: number;
  soldeDebiteur: number;
  soldeCrediteur: number;
}

export default function BalancePage() {
  const router = useRouter();
  const [balance, setBalance] = useState<LigneBalance[]>([]);
  const [loading, setLoading] = useState(true);
  const [entreprise, setEntreprise] = useState<Entreprise | null>(null);
  const [selectedExercice, setSelectedExercice] = useState<number | null>(null);
  const [entrepriseId, setEntrepriseId] = useState<number | null>(null);
  const [comptes, setComptes] = useState<Compte[]>([]);
  const [filterClasse, setFilterClasse] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedId = localStorage.getItem('currentEntrepriseId');
      if (savedId) {
        setEntrepriseId(Number(savedId));
      }
    }
  }, []);

  useEffect(() => {
    if (entrepriseId) {
      loadEntreprise(entrepriseId);
      loadComptes(entrepriseId);
    }
  }, [entrepriseId]);

  useEffect(() => {
    if (entrepriseId && selectedExercice && comptes.length > 0) {
      calculerBalance();
    }
  }, [entrepriseId, selectedExercice, comptes]);

  const loadEntreprise = async (id: number) => {
    try {
      const data = await entreprisesApi.getOne(id);
      setEntreprise(data);
      if (data.exercices && data.exercices.length > 0) {
        const dernierExercice = data.exercices.sort((a: any, b: any) => b.annee - a.annee)[0];
        setSelectedExercice(dernierExercice.id);
      }
    } catch (err) {
      console.error('Erreur chargement entreprise:', err);
    }
  };

  const loadComptes = async (id: number) => {
    try {
      const data = await comptesApi.getAll(id);
      setComptes(data);
    } catch (err) {
      console.error('Erreur chargement comptes:', err);
    }
  };

  const calculerBalance = async () => {
    if (!entrepriseId || !selectedExercice) return;

    setLoading(true);
    try {
      const ecritures = await ecrituresApi.getAll(entrepriseId, selectedExercice);

      // Calculer les totaux par compte
      const totauxParCompte: { [key: string]: { debit: number; credit: number } } = {};

      ecritures.forEach((ecriture: Ecriture) => {
        ecriture.lignes.forEach((ligne) => {
          const compte = ligne.numero_compte;
          if (!totauxParCompte[compte]) {
            totauxParCompte[compte] = { debit: 0, credit: 0 };
          }
          totauxParCompte[compte].debit += Number(ligne.debit) || 0;
          totauxParCompte[compte].credit += Number(ligne.credit) || 0;
        });
      });

      // Créer la balance
      const balanceData: LigneBalance[] = Object.keys(totauxParCompte)
        .sort()
        .map((numeroCompte) => {
          const totaux = totauxParCompte[numeroCompte];
          const solde = totaux.debit - totaux.credit;

          // Récupérer le libellé du compte
          const compte = comptes.find(c => c.numero_compte === numeroCompte);
          const libelle = compte?.libelle || 'Compte inconnu';

          return {
            numero_compte: numeroCompte,
            libelle,
            debitTotal: totaux.debit,
            creditTotal: totaux.credit,
            soldeDebiteur: solde > 0 ? solde : 0,
            soldeCrediteur: solde < 0 ? Math.abs(solde) : 0,
          };
        })
        .filter(ligne => ligne.debitTotal !== 0 || ligne.creditTotal !== 0); // Exclure les comptes sans mouvement

      setBalance(balanceData);
    } catch (err) {
      console.error('Erreur calcul balance:', err);
    } finally {
      setLoading(false);
    }
  };

  // Filtrage par classe de compte
  const filteredBalance = filterClasse
    ? balance.filter(ligne => ligne.numero_compte.startsWith(filterClasse))
    : balance;

  // Calcul des totaux
  const totaux = filteredBalance.reduce(
    (acc, ligne) => ({
      debit: acc.debit + ligne.debitTotal,
      credit: acc.credit + ligne.creditTotal,
      soldeDebiteur: acc.soldeDebiteur + ligne.soldeDebiteur,
      soldeCrediteur: acc.soldeCrediteur + ligne.soldeCrediteur,
    }),
    { debit: 0, credit: 0, soldeDebiteur: 0, soldeCrediteur: 0 }
  );

  if (!entrepriseId) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
        <TopMenu />
        <div className="max-w-6xl mx-auto p-8">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Balance Comptable</h2>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <p className="text-yellow-800 mb-4">
                ⚠️ Veuillez d'abord sélectionner une entreprise
              </p>
              <button
                onClick={() => router.push('/liste')}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Choisir une entreprise
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
          onClick={() => router.push(`/dashboard/${entrepriseId}`)}
          className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
        >
          ← Retour au dashboard
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Balance Comptable</h2>
            {entreprise && (
              <p className="text-gray-600">
                Entreprise : <span className="font-semibold">{entreprise.raison_sociale}</span>
              </p>
            )}
          </div>

          {/* Filtres */}
          <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Exercice
              </label>
              <select
                value={selectedExercice || ''}
                onChange={(e) => setSelectedExercice(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Sélectionner un exercice</option>
                {entreprise?.exercices?.map((ex: any) => (
                  <option key={ex.id} value={ex.id}>
                    Exercice {ex.annee}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Classe de comptes
              </label>
              <select
                value={filterClasse}
                onChange={(e) => setFilterClasse(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Toutes les classes</option>
                <option value="1">Classe 1 - Capitaux</option>
                <option value="2">Classe 2 - Immobilisations</option>
                <option value="3">Classe 3 - Stocks</option>
                <option value="4">Classe 4 - Tiers</option>
                <option value="5">Classe 5 - Financiers</option>
                <option value="6">Classe 6 - Charges</option>
                <option value="7">Classe 7 - Produits</option>
              </select>
            </div>
          </div>

          {/* Actions */}
          <div className="mb-6 flex gap-4">
            <button
              onClick={() => window.print()}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              📄 Imprimer
            </button>
          </div>

          {/* Balance */}
          {filteredBalance.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">Aucune écriture pour cet exercice</p>
              <button
                onClick={() => router.push('/saisie')}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
              >
                Créer la première écriture
              </button>
            </div>
          ) : (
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
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                      Solde Débiteur
                    </th>
                    <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                      Solde Créditeur
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredBalance.map((ligne, idx) => (
                    <tr
                      key={idx}
                      onClick={() => router.push(`/comptes/${ligne.numero_compte}`)}
                      className="hover:bg-blue-50 cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3 text-sm font-mono text-blue-600 font-semibold">{ligne.numero_compte}</td>
                      <td className="px-4 py-3 text-sm text-gray-700">{ligne.libelle}</td>
                      <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                        {ligne.debitTotal > 0 ? ligne.debitTotal.toFixed(2) : ''}
                      </td>
                      <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                        {ligne.creditTotal > 0 ? ligne.creditTotal.toFixed(2) : ''}
                      </td>
                      <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                        {ligne.soldeDebiteur > 0 ? ligne.soldeDebiteur.toFixed(2) : ''}
                      </td>
                      <td className="px-4 py-3 text-sm text-right font-mono text-gray-900">
                        {ligne.soldeCrediteur > 0 ? ligne.soldeCrediteur.toFixed(2) : ''}
                      </td>
                    </tr>
                  ))}
                  {/* Ligne de totaux */}
                  <tr className="bg-blue-50 font-bold">
                    <td colSpan={2} className="px-4 py-3 text-sm text-blue-900">TOTAUX</td>
                    <td className="px-4 py-3 text-sm text-right font-mono text-blue-900">
                      {totaux.debit.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-mono text-blue-900">
                      {totaux.credit.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-mono text-blue-900">
                      {totaux.soldeDebiteur.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right font-mono text-blue-900">
                      {totaux.soldeCrediteur.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-4 text-sm text-gray-600">
                <p>{filteredBalance.length} compte{filteredBalance.length > 1 ? 's' : ''} affiché{filteredBalance.length > 1 ? 's' : ''}</p>
                <p className="mt-2">
                  Équilibre : {totaux.debit.toFixed(2)} = {totaux.credit.toFixed(2)}
                  {Math.abs(totaux.debit - totaux.credit) < 0.01
                    ? ' ✅ Équilibrée'
                    : ' ⚠️ Déséquilibrée'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
