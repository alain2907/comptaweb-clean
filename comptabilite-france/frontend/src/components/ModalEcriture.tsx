import { useState, useEffect } from 'react';
import { ecrituresApi } from '../api/ecritures';

interface ModalEcritureProps {
  ecritureId: number;
  onClose: () => void;
}

export default function ModalEcriture({ ecritureId, onClose }: ModalEcritureProps) {
  const [ecriture, setEcriture] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEcriture();
  }, [ecritureId]);

  const loadEcriture = async () => {
    try {
      setLoading(true);
      const data = await ecrituresApi.getById(ecritureId);
      setEcriture(data);
    } catch (err) {
      console.error('Erreur chargement écriture:', err);
      alert('Erreur lors du chargement de l\'écriture');
      onClose();
    } finally {
      setLoading(false);
    }
  };

  const formatMontant = (montant: number) => {
    return new Intl.NumberFormat('fr-FR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(montant);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('fr-FR');
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">📝 Détail de l'écriture</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 text-3xl font-bold leading-none"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">⏳ Chargement...</p>
            </div>
          ) : ecriture ? (
            <div className="space-y-6">
              {/* Informations générales */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-3">Informations générales</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Date</p>
                    <p className="font-semibold">{formatDate(ecriture.date_ecriture)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">N° Pièce</p>
                    <p className="font-semibold font-mono">{ecriture.numero_piece}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Journal</p>
                    <p className="font-semibold">{ecriture.journal?.code || '-'}</p>
                  </div>
                  <div className="col-span-2 md:col-span-3">
                    <p className="text-xs text-gray-600 mb-1">Libellé</p>
                    <p className="font-semibold">{ecriture.libelle}</p>
                  </div>
                </div>
              </div>

              {/* Lignes d'écriture */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Lignes comptables</h3>
                <div className="overflow-x-auto">
                  <table className="w-full border border-gray-300">
                    <thead>
                      <tr className="bg-gradient-to-r from-gray-100 to-gray-200">
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Compte</th>
                        <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700 border-b">Libellé</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700 border-b">Débit</th>
                        <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700 border-b">Crédit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {ecriture.lignes?.map((ligne: any, index: number) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 text-sm font-mono font-semibold text-blue-700 border-b">
                            {ligne.numero_compte}
                          </td>
                          <td className="px-4 py-3 text-sm border-b">
                            {ligne.libelle_compte}
                          </td>
                          <td className="px-4 py-3 text-sm text-right font-mono border-b">
                            {ligne.debit > 0 ? (
                              <span className="text-green-700 font-semibold">
                                {formatMontant(ligne.debit)} €
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-sm text-right font-mono border-b">
                            {ligne.credit > 0 ? (
                              <span className="text-orange-700 font-semibold">
                                {formatMontant(ligne.credit)} €
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </td>
                        </tr>
                      ))}

                      {/* Ligne de totaux */}
                      <tr className="bg-blue-100 font-bold">
                        <td className="px-4 py-3 text-sm" colSpan={2}>
                          TOTAUX
                        </td>
                        <td className="px-4 py-3 text-sm text-right font-mono text-green-800">
                          {formatMontant(
                            ecriture.lignes?.reduce((sum: number, l: any) => sum + l.debit, 0) || 0
                          )} €
                        </td>
                        <td className="px-4 py-3 text-sm text-right font-mono text-orange-800">
                          {formatMontant(
                            ecriture.lignes?.reduce((sum: number, l: any) => sum + l.credit, 0) || 0
                          )} €
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Validation */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Équilibre de l'écriture</p>
                    <p className="text-lg font-bold">
                      {(() => {
                        const totalDebit = ecriture.lignes?.reduce((sum: number, l: any) => sum + l.debit, 0) || 0;
                        const totalCredit = ecriture.lignes?.reduce((sum: number, l: any) => sum + l.credit, 0) || 0;
                        const equilibree = Math.abs(totalDebit - totalCredit) < 0.01;
                        return equilibree ? (
                          <span className="text-green-700">✓ Équilibrée</span>
                        ) : (
                          <span className="text-red-700">✗ Non équilibrée</span>
                        );
                      })()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">ID Écriture</p>
                    <p className="text-lg font-bold font-mono text-gray-900">#{ecriture.id}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-red-500 text-lg">❌ Écriture non trouvée</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-semibold"
          >
            Fermer
          </button>
          <button
            onClick={() => alert('Fonctionnalité de modification en cours de développement')}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold"
          >
            ✏️ Modifier
          </button>
        </div>
      </div>
    </div>
  );
}
