import '../index.css';
import type { AppProps } from 'next/app';
import { useRouter } from 'next/router';
import { EntrepriseProvider } from '../contexts/EntrepriseContext';
import { WindowProvider } from '../contexts/WindowContext';
import WindowContainer from '../components/WindowContainer';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const isPWA = router.pathname.startsWith('/pwa');

  // Pages PWA : pas de contexte EntrepriseContext ni WindowContext
  if (isPWA) {
    return <Component {...pageProps} />;
  }

  // Pages normales : avec contextes
  return (
    <EntrepriseProvider>
      <WindowProvider>
        <Component {...pageProps} />
        <WindowContainer />
      </WindowProvider>
    </EntrepriseProvider>
  );
}
