import '../index.css';
import type { AppProps } from 'next/app';

// PWA uniquement - pas de EntrepriseProvider ni WindowProvider
export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}
