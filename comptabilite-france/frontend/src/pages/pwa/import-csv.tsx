import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  getAllEntreprises,
  getExercicesByEntreprise,
  getAllComptes,
  createCompte,
  createEcriture,
} from '../../lib/storageAdapter';
import PWANavbar from '../../components/PWANavbar';

interface CSVLine {
  id: string;
  date: string;
  libelle: string;
  montant: number;
  compte?: string;
}

export default function ImportCSVPWA() {
  const router = useRouter();
  const [entreprises, setEntreprises] = useState<any[]>([]);
  const [selectedEntreprise, setSelectedEntreprise] = useState<number | null>(null);
  const [exercices, setExercices] = useState<any[]>([]);
  const [selectedExercice, setSelectedExercice] = useState<number | null>(null);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [csvLines, setCsvLines] = useState<CSVLine[]>([]);
  const [comptes, setComptes] = useState<any[]>([]);
  const [compteContrepartie, setCompteContrepartie] = useState<string>('512000');
  const [step, setStep] = useState<'select' | 'preview' | 'done'>('select');
  const [importing, setImporting] = useState(false);
  const [libelleCompteMap, setLibelleCompteMap] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    loadData();
    loadMapFromLocalStorage();
  }, []);

  useEffect(() => {
    if (selectedEntreprise) {
      loadExercices(selectedEntreprise);
      loadComptes();
    }
  }, [selectedEntreprise]);

  async function loadData() {
    const data = await getAllEntreprises();
    setEntreprises(data);
    if (data.length > 0) {
      setSelectedEntreprise(data[0].id);
    }
  }

  async function loadExercices(entrepriseId: number) {
    const data = await getExercicesByEntreprise(entrepriseId);
    setExercices(data);
    if (data.length > 0) {
      setSelectedExercice(data[0].id);
    }
  }

  async function loadComptes() {
    const data = await getAllComptes();
    setComptes(data);
  }

  function loadMapFromLocalStorage() {
    const saved = localStorage.getItem('pwa_libelleCompteMap');
    if (saved) {
      setLibelleCompteMap(JSON.parse(saved));
    }
  }

  function saveMapToLocalStorage(map: { [key: string]: string }) {
    localStorage.setItem('pwa_libelleCompteMap', JSON.stringify(map));
  }

  function findCompteForLibelle(libelle: string): string | undefined {
    // Exact match
    if (libelleCompteMap[libelle]) {
      return libelleCompteMap[libelle];
    }

    // Prefix match (longest first)
    const matchingKeys = Object.keys(libelleCompteMap)
      .filter((key) => libelle.startsWith(key))
      .sort((a, b) => b.length - a.length);

    if (matchingKeys.length > 0) {
      return libelleCompteMap[matchingKeys[0]];
    }

    return undefined;
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setCsvFile(file);
    const text = await file.text();
    parseCSV(text);
  }

  function parseCSV(text: string) {
    const lines = text.split('\n').filter((line) => line.trim());
    const dataLines = lines.slice(1); // Skip header

    const parsed: CSVLine[] = dataLines
      .map((line, index) => {
        const parts = line.split(';');
        if (parts.length < 3) return null;

        const dateOriginal = parts[0].trim();
        const libelle = parts[1].trim();
        const montantOriginal = parts[2].trim();

        // Parse date DD-MM-YYYY to YYYY-MM-DD
        const dateParts = dateOriginal.split(' ')[0].split('-');
        const date = `${dateParts[2]}-${dateParts[1]}-${dateParts[0]}`;

        // Parse montant
        const montant = parseFloat(montantOriginal.replace(',', '.'));

        // Pré-remplir compte si déjà enregistré
        const comptePredefini = findCompteForLibelle(libelle);

        return {
          id: `line-${index}-${Date.now()}`,
          date,
          libelle,
          montant,
          compte: comptePredefini,
        };
      })
      .filter((line): line is CSVLine => line !== null);

    setCsvLines(parsed);
    setStep('preview');
  }

  function handleCompteChange(lineId: string, compte: string) {
    const currentLine = csvLines.find(line => line.id === lineId);
    if (!currentLine) return;

    const currentLibelle = currentLine.libelle;

    // Mettre à jour la ligne courante + toutes les lignes avec le même libellé
    setCsvLines((prev) =>
      prev.map((line) =>
        line.id === lineId || line.libelle === currentLibelle
          ? { ...line, compte }
          : line
      )
    );

    // Sauvegarder l'association libellé → compte
    if (compte && compte.trim() !== '') {
      const newMap = { ...libelleCompteMap, [currentLibelle]: compte };
      setLibelleCompteMap(newMap);
      saveMapToLocalStorage(newMap);
    }
  }

  function handleSaveMapping(libelle: string, compte: string) {
    const newMap = { ...libelleCompteMap, [libelle]: compte };
    setLibelleCompteMap(newMap);
    saveMapToLocalStorage(newMap);
  }

  async function handleImport() {
    if (!selectedExercice) {
      alert('Veuillez sélectionner un exercice');
      return;
    }

    // Vérifier que toutes les lignes ont un compte
    const lignesSansCompte = csvLines.filter((line) => !line.compte);
    if (lignesSansCompte.length > 0) {
      alert(`${lignesSansCompte.length} ligne(s) sans compte défini`);
      return;
    }

    setImporting(true);

    try {
      // Créer les comptes manquants
      const comptesExistants = new Set(comptes.map((c) => c.numero));
      const comptesACreer = new Set<string>();

      csvLines.forEach((line) => {
        if (line.compte && !comptesExistants.has(line.compte)) {
          comptesACreer.add(line.compte);
        }
        if (!comptesExistants.has(compteContrepartie)) {
          comptesACreer.add(compteContrepartie);
        }
      });

      for (const numeroCompte of comptesACreer) {
        await createCompte({
          numero: numeroCompte,
          nom: `Compte ${numeroCompte}`,
          type: numeroCompte.startsWith('6') ? 'charge' : 'produit',
        });
      }

      // Créer les écritures
      for (const line of csvLines) {
        if (!line.compte) continue;

        const pieceRef = `IMP-${Date.now()}`;

        // Écriture débit/crédit selon le signe
        const isDebit = line.montant < 0;
        const montantAbs = Math.abs(line.montant);

        // Ligne principale
        await createEcriture({
          exerciceId: selectedExercice,
          date: line.date,
          journal: 'BQ',
          pieceRef,
          libelle: line.libelle,
          compteNumero: line.compte,
          debit: isDebit ? montantAbs : undefined,
          credit: !isDebit ? montantAbs : undefined,
        });

        // Ligne de contrepartie
        await createEcriture({
          exerciceId: selectedExercice,
          date: line.date,
          journal: 'BQ',
          pieceRef,
          libelle: line.libelle,
          compteNumero: compteContrepartie,
          debit: !isDebit ? montantAbs : undefined,
          credit: isDebit ? montantAbs : undefined,
        });

        // Sauvegarder mapping
        if (line.compte) {
          handleSaveMapping(line.libelle, line.compte);
        }
      }

      setStep('done');
    } catch (error) {
      console.error('Erreur import:', error);
      alert('Erreur lors de l\'import');
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PWANavbar />

      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push('/pwa')}
                className="text-gray-600 hover:text-gray-900"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Import CSV</h1>
            </div>
            {selectedEntreprise && (
              <div className="text-right">
                <p className="text-sm text-gray-500">Entreprise active</p>
                <p className="text-lg font-semibold text-gray-900">
                  {entreprises.find(e => e.id === selectedEntreprise)?.raison_sociale ||
                   entreprises.find(e => e.id === selectedEntreprise)?.nom}
                </p>
                {selectedExercice && (
                  <p className="text-sm text-gray-600">
                    Exercice {exercices.find(ex => ex.id === selectedExercice)?.annee}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {step === 'select' && (
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">1. Sélection</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Entreprise
                </label>
                <select
                  value={selectedEntreprise || ''}
                  onChange={(e) => setSelectedEntreprise(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {entreprises.map((e) => (
                    <option key={e.id} value={e.id}>
                      {e.raison_sociale || e.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Exercice
                </label>
                <select
                  value={selectedExercice || ''}
                  onChange={(e) => setSelectedExercice(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {exercices.map((ex) => (
                    <option key={ex.id} value={ex.id}>
                      {ex.annee}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Compte de contrepartie (banque)
                </label>
                <input
                  type="text"
                  value={compteContrepartie}
                  onChange={(e) => setCompteContrepartie(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  placeholder="512000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fichier CSV
                </label>
                <p className="text-sm text-gray-500 mb-2">
                  Format : date;libellé;montant (date : DD-MM-YYYY, montant : avec virgule)
                </p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileSelect}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>
        )}

        {step === 'preview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  2. Prévisualisation ({csvLines.length} lignes)
                </h2>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep('select')}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
                  >
                    Annuler
                  </button>
                  <button
                    onClick={handleImport}
                    disabled={importing}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {importing ? 'Import en cours...' : 'Importer'}
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Date
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Libellé
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                        Montant
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                        Compte
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {csvLines.map((line) => (
                      <tr key={line.id}>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {line.date}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">{line.libelle}</td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-right">
                          <span
                            className={
                              line.montant < 0 ? 'text-red-600' : 'text-green-600'
                            }
                          >
                            {line.montant.toFixed(2)} €
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <input
                            type="text"
                            value={line.compte || ''}
                            onChange={(e) =>
                              handleCompteChange(line.id, e.target.value)
                            }
                            className="w-32 px-2 py-1 border border-gray-300 rounded text-sm"
                            placeholder="Ex: 606100"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {step === 'done' && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <div className="mb-4">
              <svg
                className="mx-auto h-16 w-16 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Import terminé !</h2>
            <p className="text-gray-600 mb-6">
              {csvLines.length * 2} écritures créées
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => {
                  setCsvLines([]);
                  setStep('select');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Nouvel import
              </button>
              <button
                onClick={() => router.push('/pwa')}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
              >
                Retour au dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
