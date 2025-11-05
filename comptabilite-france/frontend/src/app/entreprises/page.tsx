import { useState } from 'react';
import { entreprisesApi, type Entreprise } from '../../api/entreprises';

interface EntreprisesProps {
  entreprises: Entreprise[];
  setEntreprises: (entreprises: Entreprise[]) => void;
  selectedEntreprise: number | null;
  setSelectedEntreprise: (id: number | null) => void;
  setSelectedExercice: (id: number | null) => void;
  setCurrentPage: (page: string) => void;
  setError: (msg: string | null) => void;
  setSuccess: (msg: string | null) => void;
}

export function Entreprises({
  entreprises,
  setEntreprises,
  selectedEntreprise,
  setSelectedEntreprise,
  setSelectedExercice,
  setCurrentPage,
  setError,
  setSuccess
}: EntreprisesProps) {
  const [editingEntreprise, setEditingEntreprise] = useState<Entreprise | null>(null);

  return (
    <div className="bg-white rounded-lg shadow-lg p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Gestion des entreprises</h2>

      {/* Formulaire création entreprise */}
      <div className="mb-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-lg mb-4">Créer une nouvelle entreprise</h3>
        <form onSubmit={async (e) => {
          e.preventDefault();
          const form = e.target as HTMLFormElement;
          const formData = new FormData(form);
          try {
            // Créer l'entreprise
            const newEntreprise = await entreprisesApi.create({
              raison_sociale: formData.get('raison_sociale') as string,
              siret: formData.get('siret') as string || undefined,
              forme_juridique: formData.get('forme_juridique') as string || undefined,
              adresse: formData.get('adresse') as string || undefined,
              code_postal: formData.get('code_postal') as string || undefined,
              ville: formData.get('ville') as string || undefined,
            });

            // Créer l'exercice associé
            const dateDebut = formData.get('exercice_date_debut') as string;
            const dateFin = formData.get('exercice_date_fin') as string;
            const annee = new Date(dateDebut).getFullYear();

            await fetch('http://localhost:3001/api/exercices', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                entreprise_id: newEntreprise.id,
                annee: annee,
                date_debut: dateDebut,
                date_fin: dateFin,
                cloture: false,
              }),
            });

            setEntreprises([...entreprises, newEntreprise]);
            setSelectedEntreprise(newEntreprise.id!);
            setSuccess('Entreprise et exercice créés avec succès !');
            form.reset();
          } catch (err) {
            setError('Erreur lors de la création de l\'entreprise');
          }
        }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Raison sociale <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="raison_sociale"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">SIRET</label>
            <input
              type="text"
              name="siret"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Forme juridique</label>
            <select
              name="forme_juridique"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Sélectionner...</option>
              <option value="SARL">SARL</option>
              <option value="SAS">SAS</option>
              <option value="SASU">SASU</option>
              <option value="EURL">EURL</option>
              <option value="SA">SA</option>
              <option value="SNC">SNC</option>
              <option value="EI">Entreprise Individuelle</option>
              <option value="MICRO">Micro-entreprise</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
            <input
              type="text"
              name="adresse"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Code postal</label>
            <input
              type="text"
              name="code_postal"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
            <input
              type="text"
              name="ville"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date de début exercice <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="exercice_date_debut"
              required
              defaultValue={`${new Date().getFullYear()}-01-01`}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Date de fin exercice <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="exercice_date_fin"
              required
              defaultValue={`${new Date().getFullYear()}-12-31`}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              Créer l'entreprise
            </button>
          </div>
        </form>
      </div>

      {/* Liste des entreprises */}
      <div>
        <h3 className="font-semibold text-lg mb-4">Entreprises existantes</h3>
        {entreprises.length === 0 ? (
          <p className="text-gray-500">Aucune entreprise créée pour le moment</p>
        ) : (
          <div className="space-y-4">
            {entreprises.map((e) => (
              <div
                key={e.id}
                className={`p-4 rounded border transition ${
                  selectedEntreprise === e.id
                    ? 'bg-blue-50 border-blue-400 border-2'
                    : 'bg-gray-50 border-gray-300 hover:border-gray-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 cursor-pointer" onClick={() => setSelectedEntreprise(e.id!)}>
                    <h3 className="font-semibold text-lg">{e.raison_sociale}</h3>
                    {e.siret && <p className="text-sm text-gray-600">SIRET: {e.siret}</p>}
                    {e.forme_juridique && <p className="text-sm text-gray-600">{e.forme_juridique}</p>}
                    {e.adresse && <p className="text-sm text-gray-600">{e.adresse}</p>}
                    {(e.code_postal || e.ville) && (
                      <p className="text-sm text-gray-600">{e.code_postal} {e.ville}</p>
                    )}
                    {(e as any).exercices && (e as any).exercices.length > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <p className="text-xs font-medium text-gray-700 mb-1">Exercices comptables :</p>
                        {(e as any).exercices.map((ex: any) => (
                          <p key={ex.id} className="text-xs text-gray-600">
                            📅 {ex.annee} : {new Date(ex.date_debut).toLocaleDateString('fr-FR')} → {new Date(ex.date_fin).toLocaleDateString('fr-FR')}
                            {ex.cloture && <span className="ml-2 text-red-600 font-medium">(Clôturé)</span>}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {selectedEntreprise === e.id && (
                      <span className="px-3 py-1 bg-blue-600 text-white text-sm rounded-full">
                        Active
                      </span>
                    )}
                    <button
                      onClick={async (ev) => {
                        ev.stopPropagation();
                        console.log('🔵 Bouton Ouvrir cliqué pour entreprise:', e.raison_sociale);

                        try {
                          // Recharger les entreprises pour s'assurer d'avoir les exercices
                          console.log('🔵 Chargement des entreprises...');
                          const entreprisesReloaded = await entreprisesApi.getAll();
                          console.log('🔵 Entreprises chargées:', entreprisesReloaded);
                          setEntreprises(entreprisesReloaded);

                          // Trouver l'entreprise rechargée
                          const entrepriseReloaded = entreprisesReloaded.find(ent => ent.id === e.id);
                          console.log('🔵 Entreprise trouvée:', entrepriseReloaded);
                          console.log('🔵 Exercices de l\'entreprise:', (entrepriseReloaded as any)?.exercices);

                          // Charger les exercices de l'entreprise
                          if ((entrepriseReloaded as any)?.exercices && (entrepriseReloaded as any).exercices.length > 0) {
                            // Sélectionner le premier exercice non clôturé ou le premier exercice
                            const exerciceOuvert = (entrepriseReloaded as any).exercices.find((ex: any) => !ex.cloture) || (entrepriseReloaded as any).exercices[0];
                            console.log('🔵 Exercice sélectionné:', exerciceOuvert);

                            // Important: tout faire en une seule fois pour éviter les re-rendus intermédiaires
                            setSelectedExercice(exerciceOuvert.id);
                            setSelectedEntreprise(e.id!);
                            console.log('🔵 Navigation vers dashboard...');
                            setCurrentPage('dashboard');
                          } else {
                            console.log('🔴 Aucun exercice trouvé!');
                            setError('Aucun exercice trouvé pour cette entreprise');
                          }
                        } catch (err) {
                          console.log('🔴 Erreur:', err);
                          setError('Erreur lors du chargement de l\'entreprise');
                          console.error(err);
                        }
                      }}
                      className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700 font-medium"
                    >
                      📂 Ouvrir
                    </button>
                    <button
                      onClick={(ev) => {
                        ev.stopPropagation();
                        setEditingEntreprise(e);
                      }}
                      className="px-3 py-1 bg-yellow-500 text-white text-sm rounded hover:bg-yellow-600"
                    >
                      ✏️ Modifier
                    </button>
                    <button
                      onClick={(ev) => {
                        ev.stopPropagation();
                        if (confirm(`Êtes-vous sûr de vouloir supprimer "${e.raison_sociale}" ?`)) {
                          entreprisesApi.delete(e.id!)
                            .then(() => {
                              setEntreprises(entreprises.filter(ent => ent.id !== e.id));
                              if (selectedEntreprise === e.id) setSelectedEntreprise(null);
                              setSuccess('Entreprise supprimée avec succès');
                            })
                            .catch(() => setError('Erreur lors de la suppression'));
                        }
                      }}
                      className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                    >
                      🗑️ Supprimer
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal de modification entreprise */}
      {editingEntreprise && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-4">Modifier l'entreprise</h3>
            <form onSubmit={async (e) => {
              e.preventDefault();
              const form = e.target as HTMLFormElement;
              const formData = new FormData(form);
              try {
                const updated = await entreprisesApi.update(editingEntreprise.id!, {
                  raison_sociale: formData.get('raison_sociale') as string,
                  siret: formData.get('siret') as string || undefined,
                  forme_juridique: formData.get('forme_juridique') as string || undefined,
                  adresse: formData.get('adresse') as string || undefined,
                  code_postal: formData.get('code_postal') as string || undefined,
                  ville: formData.get('ville') as string || undefined,
                });
                setEntreprises(entreprises.map(ent =>
                  ent.id === editingEntreprise.id ? { ...ent, ...updated } : ent
                ));
                setEditingEntreprise(null);
                setSuccess('Entreprise modifiée avec succès');
              } catch (err) {
                setError('Erreur lors de la modification de l\'entreprise');
              }
            }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Raison sociale <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="raison_sociale"
                  defaultValue={editingEntreprise.raison_sociale}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">SIRET</label>
                <input
                  type="text"
                  name="siret"
                  defaultValue={editingEntreprise.siret || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Forme juridique</label>
                <select
                  name="forme_juridique"
                  defaultValue={editingEntreprise.forme_juridique || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner...</option>
                  <option value="SARL">SARL</option>
                  <option value="SAS">SAS</option>
                  <option value="SASU">SASU</option>
                  <option value="EURL">EURL</option>
                  <option value="SA">SA</option>
                  <option value="SNC">SNC</option>
                  <option value="EI">Entreprise Individuelle</option>
                  <option value="MICRO">Micro-entreprise</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                <input
                  type="text"
                  name="adresse"
                  defaultValue={editingEntreprise.adresse || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Code postal</label>
                <input
                  type="text"
                  name="code_postal"
                  defaultValue={editingEntreprise.code_postal || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
                <input
                  type="text"
                  name="ville"
                  defaultValue={editingEntreprise.ville || ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="md:col-span-2 flex gap-4">
                <button
                  type="button"
                  onClick={() => setEditingEntreprise(null)}
                  className="flex-1 py-2 px-4 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
