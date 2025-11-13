import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../lib/firebase';

export default function ConfigurerBackendPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [machineKey, setMachineKey] = useState<string>('');
  const [copied, setCopied] = useState<string>('');

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      if (!currentUser) {
        router.push('/login-firebase');
        return;
      }
      setUser(currentUser);
      setLoading(false);

      // Générer ou récupérer une machine key depuis localStorage
      const savedKey = localStorage.getItem('machine_key');
      if (savedKey) {
        setMachineKey(savedKey);
      } else {
        generateMachineKey();
      }
    });

    return () => unsubscribe();
  }, [router]);

  const generateMachineKey = () => {
    const key = `machine-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    setMachineKey(key);
    localStorage.setItem('machine_key', key);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  const installDir = "~/Library/Application Support/ComptabiliteFrance";
  const dataDir = "~/Documents/ComptabiliteFrance";
  const plistFile = "~/Library/LaunchAgents/com.comptabilite.france.backend.plist";

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">⚙️ Configurer le Backend Local</h1>
          <p className="text-gray-600 mb-8">
            Configuration de la connexion WebSocket entre votre backend local et Railway
          </p>

          {/* Étape 1 : Vérifier l'installation */}
          <div className="mb-8 p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📋 Étape 1 : Vérifier l'installation</h2>
            <p className="text-gray-700 mb-4">
              Assurez-vous d'avoir installé le backend local avec la commande :
            </p>
            <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm mb-4">
              curl -fsSL https://compta-france.vercel.app/api/install.sh | bash
            </div>
            <p className="text-sm text-gray-600">
              Si ce n'est pas fait, allez sur <a href="/telecharger" className="text-blue-600 hover:underline">/telecharger</a>
            </p>
          </div>

          {/* Étape 2 : Informations de connexion */}
          <div className="mb-8 p-6 bg-green-50 border-2 border-green-200 rounded-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🔑 Étape 2 : Vos identifiants de connexion</h2>

            <div className="space-y-4">
              {/* Firebase UID */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Firebase UID (USER_ID)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={user?.uid || ''}
                    readOnly
                    className="flex-1 px-4 py-3 bg-white border-2 border-gray-300 rounded-lg font-mono text-sm"
                  />
                  <button
                    onClick={() => copyToClipboard(user?.uid || '', 'uid')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    {copied === 'uid' ? '✓ Copié' : 'Copier'}
                  </button>
                </div>
              </div>

              {/* Machine Key */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Clé Machine (MACHINE_KEY)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={machineKey}
                    readOnly
                    className="flex-1 px-4 py-3 bg-white border-2 border-gray-300 rounded-lg font-mono text-sm"
                  />
                  <button
                    onClick={() => copyToClipboard(machineKey, 'key')}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                  >
                    {copied === 'key' ? '✓ Copié' : 'Copier'}
                  </button>
                  <button
                    onClick={generateMachineKey}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                  >
                    Regénérer
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Étape 3 : Configurer le LaunchAgent */}
          <div className="mb-8 p-6 bg-purple-50 border-2 border-purple-200 rounded-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">🔧 Étape 3 : Configurer le backend</h2>

            <p className="text-gray-700 mb-4">
              Ouvrez le Terminal et exécutez ces commandes pour configurer votre backend :
            </p>

            <div className="space-y-4">
              {/* Commande 1 : Arrêter le service */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">1. Arrêter le service</p>
                <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                  launchctl unload {plistFile}
                </div>
              </div>

              {/* Commande 2 : Éditer le fichier plist */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">2. Ajouter les variables d'environnement</p>
                <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto mb-2">
                  nano {plistFile}
                </div>
                <p className="text-xs text-gray-600 mb-2">Dans le fichier, ajoutez ces lignes dans la section <code className="bg-gray-200 px-1 rounded">&lt;key&gt;EnvironmentVariables&lt;/key&gt;</code> :</p>
                <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
{`<key>CLOUD_API_URL</key>
<string>https://marvelous-joy-production.up.railway.app/api</string>
<key>USER_ID</key>
<string>${user?.uid || 'VOTRE_UID'}</string>
<key>MACHINE_KEY</key>
<string>${machineKey || 'VOTRE_MACHINE_KEY'}</string>`}
                </div>
                <p className="text-xs text-gray-600 mt-2">
                  Sauvegardez avec <kbd className="bg-gray-200 px-2 py-1 rounded">Ctrl+O</kbd> puis <kbd className="bg-gray-200 px-2 py-1 rounded">Enter</kbd>, quittez avec <kbd className="bg-gray-200 px-2 py-1 rounded">Ctrl+X</kbd>
                </p>
              </div>

              {/* Commande 3 : Redémarrer le service */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">3. Redémarrer le service</p>
                <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                  launchctl load {plistFile}
                </div>
              </div>

              {/* Commande 4 : Vérifier les logs */}
              <div>
                <p className="text-sm font-semibold text-gray-700 mb-2">4. Vérifier la connexion (optionnel)</p>
                <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                  tail -f ~/Library/Logs/ComptabiliteFrance/backend.log
                </div>
                <p className="text-xs text-gray-600 mt-1">
                  Vous devriez voir : <span className="text-green-600 font-semibold">✅ Connecté au serveur Railway</span>
                </p>
              </div>
            </div>
          </div>

          {/* Architecture */}
          <div className="mb-8 p-6 bg-gray-50 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-3">📖 Comment ça fonctionne ?</h3>
            <div className="space-y-2 text-sm text-gray-700">
              <div className="flex items-start gap-2">
                <span>1.</span>
                <span>Votre backend local se connecte à Railway via WebSocket</span>
              </div>
              <div className="flex items-start gap-2">
                <span>2.</span>
                <span>Railway route vos requêtes depuis le frontend vers votre backend local</span>
              </div>
              <div className="flex items-start gap-2">
                <span>3.</span>
                <span>Toutes vos données restent 100% locales sur votre machine (SQLite)</span>
              </div>
              <div className="flex items-start gap-2">
                <span>4.</span>
                <span>Railway ne voit que les commandes, jamais les données comptables</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => router.push('/dashboard-firebase')}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold"
            >
              ← Retour au dashboard
            </button>
            <button
              onClick={() => router.push('/telecharger')}
              className="px-8 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all font-semibold"
            >
              Télécharger le backend
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
