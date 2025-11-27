import { useRouter } from 'next/router';
import { useState } from 'react';

export default function DesinstallerPage() {
  const router = useRouter();
  const [copiedStep, setCopiedStep] = useState<number | null>(null);

  const copyToClipboard = (text: string, step: number) => {
    navigator.clipboard.writeText(text);
    setCopiedStep(step);
    setTimeout(() => setCopiedStep(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              🗑️ Désinstallation Comptabilité France
            </h1>
            <p className="text-gray-600 text-lg">
              Suivez ces 6 étapes pour désinstaller complètement le backend
            </p>
          </div>

          {/* Instructions préliminaires */}
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-3">📋 Avant de commencer</h2>
            <ol className="space-y-2 text-gray-700">
              <li className="flex gap-2">
                <span className="font-bold text-yellow-600">1.</span>
                <span>Ouvrez l'application <strong>Terminal</strong> (dans Applications → Utilitaires → Terminal)</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-yellow-600">2.</span>
                <span>Gardez cette page web ouverte à côté du Terminal</span>
              </li>
              <li className="flex gap-2">
                <span className="font-bold text-yellow-600">3.</span>
                <span>Pour chaque étape ci-dessous : cliquez sur "Copier" puis collez dans le Terminal (Cmd+V) et appuyez sur Entrée</span>
              </li>
            </ol>
          </div>

          {/* Étapes de désinstallation */}
          <div className="space-y-6">
            {/* Étape 1 */}
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <h3 className="text-lg font-bold text-gray-800">Arrêter le service backend</h3>
              </div>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-3 break-all">
                launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
              </div>
              <button
                onClick={() => copyToClipboard('launchctl unload ~/Library/LaunchAgents/com.comptabilite.france.backend.plist', 1)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                {copiedStep === 1 ? '✓ Copié !' : '📋 Copier'}
              </button>
            </div>

            {/* Étape 2 */}
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <h3 className="text-lg font-bold text-gray-800">Supprimer le fichier de démarrage automatique</h3>
              </div>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-3 break-all">
                rm ~/Library/LaunchAgents/com.comptabilite.france.backend.plist
              </div>
              <button
                onClick={() => copyToClipboard('rm ~/Library/LaunchAgents/com.comptabilite.france.backend.plist', 2)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                {copiedStep === 2 ? '✓ Copié !' : '📋 Copier'}
              </button>
            </div>

            {/* Étape 3 */}
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="text-lg font-bold text-gray-800">Supprimer l'application backend</h3>
              </div>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-3 break-all">
                rm -rf ~/Library/Application\ Support/ComptabiliteFrance
              </div>
              <button
                onClick={() => copyToClipboard('rm -rf ~/Library/Application\\ Support/ComptabiliteFrance', 3)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                {copiedStep === 3 ? '✓ Copié !' : '📋 Copier'}
              </button>
            </div>

            {/* Étape 4 */}
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  4
                </div>
                <h3 className="text-lg font-bold text-gray-800">Supprimer les données comptables</h3>
              </div>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-3 break-all">
                rm -rf ~/Documents/ComptabiliteFrance
              </div>
              <button
                onClick={() => copyToClipboard('rm -rf ~/Documents/ComptabiliteFrance', 4)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                {copiedStep === 4 ? '✓ Copié !' : '📋 Copier'}
              </button>
              <p className="text-sm text-red-600 mt-2">
                ⚠️ Attention : Cette étape supprime définitivement toutes vos données comptables !
              </p>
            </div>

            {/* Étape 5 */}
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  5
                </div>
                <h3 className="text-lg font-bold text-gray-800">Supprimer les logs</h3>
              </div>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-3 break-all">
                rm -rf ~/Library/Logs/ComptabiliteFrance
              </div>
              <button
                onClick={() => copyToClipboard('rm -rf ~/Library/Logs/ComptabiliteFrance', 5)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                {copiedStep === 5 ? '✓ Copié !' : '📋 Copier'}
              </button>
            </div>

            {/* Étape 6 */}
            <div className="bg-gray-50 border-2 border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-red-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  6
                </div>
                <h3 className="text-lg font-bold text-gray-800">Supprimer le dossier LaunchAgents (si vide)</h3>
              </div>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-3 break-all">
                rmdir ~/Library/LaunchAgents 2&gt;/dev/null || true
              </div>
              <button
                onClick={() => copyToClipboard('rmdir ~/Library/LaunchAgents 2>/dev/null || true', 6)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                {copiedStep === 6 ? '✓ Copié !' : '📋 Copier'}
              </button>
              <p className="text-sm text-gray-600 mt-2">
                ℹ️ Cette commande ne supprime le dossier que s'il est vide (sans erreur si non vide)
              </p>
            </div>
          </div>

          {/* Success message */}
          <div className="bg-green-50 border-2 border-green-300 rounded-lg p-6 mt-8">
            <h2 className="text-xl font-bold text-gray-800 mb-3">✅ Désinstallation terminée !</h2>
            <p className="text-gray-700 mb-4">
              Une fois toutes les étapes effectuées, le backend est complètement désinstallé.
            </p>
            <button
              onClick={() => router.push('/installation')}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all"
            >
              🔄 Réinstaller le backend
            </button>
          </div>

          {/* Navigation */}
          <div className="mt-8 text-center">
            <button
              onClick={() => router.push('/dashboard-firebase')}
              className="px-8 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-semibold"
            >
              ← Retour au dashboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
