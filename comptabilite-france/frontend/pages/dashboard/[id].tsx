import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { entreprisesApi, type Entreprise } from '../../src/api/entreprises';

export default function DashboardPage() {
  const router = useRouter();
  const { id, exercice } = router.query;
  const [entreprise, setEntreprise] = useState<Entreprise | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadEntreprise();
    }
  }, [id]);

  const loadEntreprise = async () => {
    try {
      const data = await entreprisesApi.getOne(Number(id));
      setEntreprise(data);
    } catch (err) {
      console.error('Erreur chargement entreprise:', err);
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

  if (!entreprise) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-8 m-8">
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Entreprise introuvable</p>
          <button
            onClick={() => router.push('/liste')}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            Retour à la liste
          </button>
        </div>
      </div>
    );
  }

  const exerciceActuel = entreprise.exercices?.find((ex: any) => ex.id === Number(exercice));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Bouton retour */}
        <button
          onClick={() => router.push('/liste')}
          className="mb-4 text-blue-600 hover:text-blue-800 flex items-center gap-2"
        >
          ← Retour à la liste
        </button>

        <div className="bg-white rounded-lg shadow-lg p-8">
          {/* En-tête avec infos entreprise */}
          <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {entreprise.raison_sociale}
                </h2>
                <div className="text-sm text-gray-600 space-y-1">
                  {entreprise.siret && <p>SIRET: {entreprise.siret}</p>}
                  {entreprise.forme_juridique && <p>Forme juridique: {entreprise.forme_juridique}</p>}
                  {entreprise.adresse && <p>Adresse: {entreprise.adresse}</p>}
                  {entreprise.code_postal && entreprise.ville && (
                    <p>{entreprise.code_postal} {entreprise.ville}</p>
                  )}
                  {entreprise.email && <p>Email: {entreprise.email}</p>}
                  {entreprise.telephone && <p>Téléphone: {entreprise.telephone}</p>}
                </div>
              </div>
              <div className="text-right">
                {exerciceActuel ? (
                  <>
                    <h3 className="text-xl font-semibold text-blue-900">
                      Exercice {exerciceActuel.annee}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {new Date(exerciceActuel.date_debut).toLocaleDateString('fr-FR')} → {new Date(exerciceActuel.date_fin).toLocaleDateString('fr-FR')}
                    </p>
                    {exerciceActuel.cloture && (
                      <span className="inline-block mt-2 px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                        Exercice clôturé
                      </span>
                    )}
                  </>
                ) : (
                  <div className="text-sm text-gray-500">
                    <p className="mb-2">Aucun exercice</p>
                    <button
                      onClick={() => router.push('/entreprises')}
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
              <p className="text-3xl font-bold text-green-900">0,00 €</p>
              <p className="text-xs text-green-600 mt-1">Comptes 70-74</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-red-50 to-red-100 rounded-lg border border-red-200">
              <h3 className="text-sm font-medium text-red-800 mb-2">Charges d'exploitation</h3>
              <p className="text-3xl font-bold text-red-900">0,00 €</p>
              <p className="text-xs text-red-600 mt-1">Comptes 60-64</p>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <h3 className="text-sm font-medium text-blue-800 mb-2">Résultat d'exploitation</h3>
              <p className="text-3xl font-bold text-blue-900">0,00 €</p>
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
                    <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">0,00</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">- Coût d'achat des marchandises vendues</td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">0,00</td>
                  </tr>
                  <tr className="bg-blue-50 font-semibold">
                    <td className="px-6 py-4 text-sm text-blue-900">= Marge commerciale</td>
                    <td className="px-6 py-4 text-sm text-right text-blue-900 font-mono">0,00</td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">Production vendue</td>
                    <td className="px-6 py-4 text-sm text-right text-gray-900 font-mono">0,00</td>
                  </tr>
                  <tr className="bg-green-50 font-semibold">
                    <td className="px-6 py-4 text-sm text-green-900">= Valeur ajoutée</td>
                    <td className="px-6 py-4 text-sm text-right text-green-900 font-mono">0,00</td>
                  </tr>
                  <tr className="bg-blue-50 font-semibold">
                    <td className="px-6 py-4 text-sm text-blue-900">= Excédent brut d'exploitation (EBE)</td>
                    <td className="px-6 py-4 text-sm text-right text-blue-900 font-mono">0,00</td>
                  </tr>
                  <tr className="bg-green-50 font-bold">
                    <td className="px-6 py-4 text-sm text-green-900">= Résultat d'exploitation</td>
                    <td className="px-6 py-4 text-sm text-right text-green-900 font-mono">0,00</td>
                  </tr>
                  <tr className="bg-gradient-to-r from-green-100 to-green-50 font-bold text-lg">
                    <td className="px-6 py-4 text-green-900">= Résultat net</td>
                    <td className="px-6 py-4 text-right text-green-900 font-mono">0,00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Boutons d'actions rapides */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => router.push('/saisie')}
              className="p-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
            >
              ✏️ Nouvelle saisie
            </button>
            <button
              onClick={() => router.push('/ecritures')}
              className="p-4 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-medium transition"
            >
              📋 Liste écritures
            </button>
            <button
              onClick={() => router.push('/balance')}
              className="p-4 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
            >
              ⚖️ Balance
            </button>
            <button
              onClick={() => router.push('/grand-livre')}
              className="p-4 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition"
            >
              📖 Grand livre
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
