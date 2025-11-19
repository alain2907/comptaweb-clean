import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../lib/firebase';

export function useAuth(redirectTo: string = '/login-firebase') {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        // Utilisateur connecté
        setUser(firebaseUser);
        setLoading(false);
      } else {
        // Utilisateur non connecté → redirection
        console.log('[useAuth] Utilisateur non connecté, redirection vers', redirectTo);
        router.push(redirectTo);
      }
    });

    return () => unsubscribe();
  }, [router, redirectTo]);

  return { user, loading };
}
