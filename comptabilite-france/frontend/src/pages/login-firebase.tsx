import { useState } from 'react';
import type { FormEvent } from 'react';
import { useRouter } from 'next/router';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../lib/firebase';

export default function LoginFirebase() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let userCredential;

      if (isSignup) {
        // Créer un nouveau compte Firebase
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      } else {
        // Se connecter avec un compte existant
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      }

      // Récupérer le token Firebase
      const idToken = await userCredential.user.getIdToken();

      // Appeler le backend pour créer/récupérer l'utilisateur et la licence
      const response = await fetch(`${process.env.NEXT_PUBLIC_CLOUD_API_URL || 'https://marvelous-joy-production.up.railway.app/api'}/firebase-auth/me`, {
        headers: {
          'Authorization': `Bearer ${idToken}`,
        },
      });

      if (!response.ok) {
        throw new Error('Erreur lors de la synchronisation avec le backend');
      }

      const userData = await response.json();

      // Sauvegarder les données dans localStorage
      localStorage.setItem('firebase_user', JSON.stringify(userData));
      localStorage.setItem('firebase_token', idToken);

      // Rediriger vers le dashboard
      router.push('/dashboard-firebase');
    } catch (err: any) {
      console.error('Firebase Auth Error:', err);

      if (err.code === 'auth/email-already-in-use') {
        setError('Cet email est déjà utilisé. Essayez de vous connecter.');
      } else if (err.code === 'auth/wrong-password' || err.code === 'auth/user-not-found') {
        setError('Email ou mot de passe incorrect.');
      } else if (err.code === 'auth/weak-password') {
        setError('Le mot de passe doit contenir au moins 6 caractères.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Email invalide.');
      } else {
        setError(err.message || 'Erreur de connexion');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">🔥 Firebase Auth</h1>
          <p className="text-gray-600 mt-2">
            {isSignup ? 'Créer un compte' : 'Se connecter avec Firebase'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="votre@email.com"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              placeholder="••••••••"
              minLength={6}
            />
            {isSignup && (
              <p className="text-xs text-gray-500 mt-1">Minimum 6 caractères</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Chargement...' : (isSignup ? 'Créer mon compte' : 'Se connecter')}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsSignup(!isSignup)}
            className="text-sm text-green-600 hover:text-green-700 font-medium"
          >
            {isSignup ? 'Déjà un compte ? Se connecter' : 'Pas de compte ? Créer un compte'}
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <a href="/login" className="text-sm text-gray-600 hover:text-gray-800">
            ← Retour au login JWT classique
          </a>
        </div>
      </div>
    </div>
  );
}
