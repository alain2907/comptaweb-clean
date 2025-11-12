import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { auth } from '../lib/firebase';
import { useEntreprise } from '../contexts/EntrepriseContext';

export default function HomePage() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const { entreprise, exercice, loading: contextLoading } = useEntreprise();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (!user) {
        // Pas connecté, rediriger vers login
        router.push('/login-firebase');
        return;
      }

      // Utilisateur connecté, vérifier s'il a sélectionné une entreprise/exercice
      setChecking(false);
    });

    return () => unsubscribe();
  }, [router]);

  // Une fois l'auth vérifiée, rediriger selon le contexte
  useEffect(() => {
    if (checking || contextLoading) return;

    // Si une entreprise ET un exercice sont sélectionnés, aller au dashboard
    if (entreprise && exercice) {
      router.push('/dashboard-firebase');
      return;
    }

    // Sinon, aller à la sélection d'entreprise
    router.push('/selection-entreprise');
  }, [checking, contextLoading, entreprise, exercice, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Chargement...</p>
      </div>
    </div>
  );
}
