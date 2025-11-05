import type { Entreprise } from '../../api/entreprises';

interface DashboardProps {
  entreprises: Entreprise[];
  selectedEntreprise: number | null;
  selectedExercice: number | null;
  setCurrentPage: (page: string) => void;
}

export function Dashboard({
  entreprises,
  selectedEntreprise,
  selectedExercice,
  setCurrentPage
}: DashboardProps) {
  const entreprise = entreprises.find(e => e.id === selectedEntreprise);
  const exercice = entreprise?.exercices?.find((ex: any) => ex.id === selectedExercice);

  if (!selectedEntreprise || !entreprise) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Aucune entreprise sélectionnée</p>
          <button
            onClick={() => setCurrentPage('liste')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Choisir un dossier
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      {/* En-tête avec infos entreprise */}
      <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {entreprise.raison_sociale}
            </h2>
            <div className="text-sm text-gray-600 space-y-1">
              {entreprise.siret && (
                <p>SIRET: {entreprise.siret}</p>
              )}
              {entreprise.forme_juridique && (
                <p>Forme juridique: {entreprise.forme_juridique}</p>
              )}
            </div>
          </div>
          <div className="text-right">
            {exercice ? (
              <>
                <h3 className="text-xl font-semibold text-blue-900">
                  Exercice {exercice.annee}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {new Date(exercice.date_debut).toLocaleDateString('fr-FR')} → {new Date(exercice.date_fin).toLocaleDateString('fr-FR')}
                </p>
                {exercice.cloture && (
                  <span className="inline-block mt-2 px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                    Exercice clôturé
                  </span>
                )}
              </>
            ) : (
              <div className="text-sm text-gray-500">
                <p className="mb-2">Aucun exercice</p>
                <button
                  onClick={() => setCurrentPage('entreprises')}
                  className="px-3 py-1 bg-orange-600 text-white text-xs rounded hover:bg-orange-700"
                >
                  Créer un exercice
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
          <h3 className="text-sm font-medium text-green-800 mb-2">Produits d'exploitation</h3>
          <p className="text-3xl font-bold text-green-900">—</p>
          <p className="text-xs text-green-600 mt-1">Comptes 70-74</p>
        </div>
        <div className="p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200">
          <h3 className="text-sm font-medium text-red-800 mb-2">Charges d'exploitation</h3>
          <p className="text-3xl font-bold text-red-900">—</p>
          <p className="text-xs text-red-600 mt-1">Comptes 60-64</p>
        </div>
        <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <h3 className="text-sm font-medium text-blue-800 mb-2">Résultat d'exploitation</h3>
          <p className="text-3xl font-bold text-blue-900">—</p>
          <p className="text-xs text-blue-600 mt-1">Produits - Charges</p>
        </div>
      </div>

      {/* Soldes intermédiaires de gestion */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-4">Soldes Intermédiaires de Gestion (SIG)</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                  Indicateur
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider border-b">
                  Montant (€)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">Ventes de marchandises</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">- Coût d'achat des marchandises vendues</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="bg-blue-50 font-semibold">
                <td className="px-6 py-4 text-sm text-blue-900">= Marge commerciale</td>
                <td className="px-6 py-4 text-sm text-right text-blue-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">Production vendue</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">+ Production stockée</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">+ Production immobilisée</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="bg-blue-50 font-semibold">
                <td className="px-6 py-4 text-sm text-blue-900">= Production de l'exercice</td>
                <td className="px-6 py-4 text-sm text-right text-blue-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">- Consommations de l'exercice</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="bg-green-50 font-semibold">
                <td className="px-6 py-4 text-sm text-green-900">= Valeur ajoutée</td>
                <td className="px-6 py-4 text-sm text-right text-green-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">- Charges de personnel</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="bg-blue-50 font-semibold">
                <td className="px-6 py-4 text-sm text-blue-900">= Excédent brut d'exploitation (EBE)</td>
                <td className="px-6 py-4 text-sm text-right text-blue-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">± Autres produits et charges</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">- Dotations aux amortissements</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="bg-green-50 font-bold">
                <td className="px-6 py-4 text-sm text-green-900">= Résultat d'exploitation</td>
                <td className="px-6 py-4 text-sm text-right text-green-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">± Résultat financier</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="bg-blue-50 font-semibold">
                <td className="px-6 py-4 text-sm text-blue-900">= Résultat courant avant impôts</td>
                <td className="px-6 py-4 text-sm text-right text-blue-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">± Résultat exceptionnel</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">- Impôts sur les bénéfices</td>
                <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">—</td>
              </tr>
              <tr className="bg-gradient-to-r from-green-100 to-green-50 font-bold text-lg">
                <td className="px-6 py-4 text-green-900">= Résultat net</td>
                <td className="px-6 py-4 text-right text-green-900 font-mono">—</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Boutons d'actions rapides */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button
          onClick={() => setCurrentPage('saisie')}
          className="p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
        >
          ✏️ Nouvelle saisie
        </button>
        <button
          onClick={() => setCurrentPage('liste')}
          className="p-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition"
        >
          📋 Liste écritures
        </button>
        <button
          onClick={() => setCurrentPage('balances')}
          className="p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
        >
          ⚖️ Balance
        </button>
        <button
          onClick={() => setCurrentPage('grands-livres')}
          className="p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition"
        >
          📖 Grand livre
        </button>
      </div>
    </div>
  );
}
