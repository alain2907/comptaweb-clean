import '../index.css';
import type { AppProps } from 'next/app';
import { EntrepriseProvider } from '../contexts/EntrepriseContext';
import { WindowProvider } from '../contexts/WindowContext';
import WindowContainer from '../components/WindowContainer';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <EntrepriseProvider>
      <WindowProvider>
        <Component {...pageProps} />
        <WindowContainer />
      </WindowProvider>
    </EntrepriseProvider>
  );
}
