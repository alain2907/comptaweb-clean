import { useState } from 'react';

export default function InstallationSimplePage() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              📦 Installation Simple - Comptabilité France
            </h1>
            <p className="text-gray-600 text-lg">
              Installation manuelle en 5 étapes simples
            </p>
            <div className="mt-4 inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-lg">
              ⏱️ Temps estimé : <strong>3 minutes</strong>
            </div>
          </div>

          {/* Étape 1 */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-300 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                1
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Télécharger le backend</h2>
                <p className="text-gray-700 mb-4">
                  Téléchargez le fichier ZIP contenant le backend :
                </p>
                <a
                  href="https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/backend.zip"
                  download="backend.zip"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg"
                >
                  ⬇️ Télécharger backend.zip (82 MB)
                </a>
              </div>
            </div>
          </div>

          {/* Étape 2 */}
          <div className="bg-gradient-to-r from-green-50 to-green-100 border-2 border-green-300 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                2
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Dézipper dans le bon dossier</h2>

                <ol className="space-y-3 text-gray-700 mb-4">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <span>Ouvrez le <strong>Finder</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <span>Appuyez sur <strong>Cmd + Shift + G</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <div className="flex-1">
                      <span>Collez ce chemin :</span>
                      <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-sm mt-2 flex items-center justify-between">
                        <span>~/Library/Application Support/</span>
                        <button
                          onClick={() => copyToClipboard('~/Library/Application Support/', 'path1')}
                          className="ml-4 bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-xs"
                        >
                          {copied === 'path1' ? '✓' : '📋'}
                        </button>
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <span>Appuyez sur <strong>Entrée</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <span>Créez un nouveau dossier et nommez-le <code className="bg-gray-100 px-2 py-1 rounded">ComptabiliteFrance</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <span>Allez dans vos <strong>Téléchargements</strong>, double-cliquez sur <strong>backend.zip</strong> pour le dézipper</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <span><strong>Déplacez</strong> tous les éléments dézippés dans le dossier <strong>ComptabiliteFrance</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">•</span>
                    <span>Si macOS demande "Remplacer ?" → cliquez sur <strong>Remplacer</strong></span>
                  </li>
                </ol>

                <div className="bg-white border border-green-300 rounded p-3 text-sm">
                  <strong>✅ Résultat attendu :</strong>
                  <pre className="mt-2 text-xs text-gray-700">
~/Library/Application Support/ComptabiliteFrance/
  ├── dist/
  │   └── main.js
  ├── node_modules/
  └── package.json
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Étape 3 */}
          <div className="bg-gradient-to-r from-purple-50 to-purple-100 border-2 border-purple-300 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                3
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Créer le dossier de données</h2>

                <ol className="space-y-3 text-gray-700 mb-4">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">•</span>
                    <span>Ouvrez le <strong>Finder</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">•</span>
                    <span>Allez dans <strong>Documents</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">•</span>
                    <span>Créez un dossier nommé <code className="bg-gray-100 px-2 py-1 rounded">ComptabiliteFrance</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-purple-600">•</span>
                    <span>Créez un fichier vide nommé <code className="bg-gray-100 px-2 py-1 rounded">database.sqlite</code> dedans</span>
                  </li>
                </ol>
              </div>
            </div>
          </div>

          {/* Étape 4 */}
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 border-2 border-orange-300 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                4
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Télécharger le script de démarrage</h2>
                <p className="text-gray-700 mb-4">
                  Téléchargez le script qui démarre le backend automatiquement :
                </p>
                <a
                  href="https://pub-9e3d86a4776244b2a9dbc8478170a03f.r2.dev/start-backend.command"
                  download="start-backend.command"
                  className="inline-block bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg transition-all shadow-lg"
                >
                  ⬇️ Télécharger start-backend.command
                </a>
              </div>
            </div>
          </div>

          {/* Étape 5 */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-100 border-2 border-green-400 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                5
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-gray-800 mb-3">Lancer le backend</h2>

                <ol className="space-y-3 text-gray-700 mb-4">
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">1.</span>
                    <span><strong>Double-cliquez</strong> sur le fichier <code className="bg-gray-100 px-2 py-1 rounded">start-backend.command</code></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">2.</span>
                    <span>Si macOS vous bloque : faites <strong>Clic droit → Ouvrir</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">3.</span>
                    <span>Une fenêtre Terminal s'ouvre → le backend démarre ✅</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="font-bold text-green-600">4.</span>
                    <span><strong>Gardez cette fenêtre ouverte</strong> tant que vous utilisez l'application</span>
                  </li>
                </ol>

                <div className="bg-yellow-50 border border-yellow-400 rounded p-3 text-sm mt-4">
                  <strong>⚠️ Important :</strong> Ne fermez pas la fenêtre Terminal, sinon le backend s'arrête.
                </div>
              </div>
            </div>
          </div>

          {/* Vérification */}
          <div className="bg-gradient-to-r from-indigo-50 to-blue-100 border-2 border-indigo-300 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">✅ Vérifier que ça fonctionne</h2>
            <p className="text-gray-700 mb-4">
              Pour vérifier que le backend est bien démarré :
            </p>
            <ol className="space-y-2 text-gray-700 mb-4">
              <li>1. Ouvrez Safari</li>
              <li>2. Allez sur : <code className="bg-gray-100 px-2 py-1 rounded">http://localhost:3001</code></li>
              <li>3. Si vous voyez "Hello World" → <strong className="text-green-600">C'est bon !</strong> ✅</li>
            </ol>
            <p className="text-gray-700">
              Ensuite, allez sur l'application web :
            </p>
            <a
              href="https://gestion3008.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all"
            >
              🚀 Ouvrir l'application
            </a>
          </div>

          {/* Aide */}
          <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-3">❓ Besoin d'aide ?</h2>
            <p className="text-gray-700 mb-4">
              Si vous rencontrez un problème :
            </p>
            <div className="flex gap-4">
              <a
                href="/diagnostic"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
              >
                🔍 Diagnostic
              </a>
              <a
                href="/installation"
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg transition-all"
              >
                📦 Installation automatique
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="mt-8 text-center">
            <a
              href="/"
              className="inline-block px-8 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold"
            >
              ← Retour à l'accueil
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
