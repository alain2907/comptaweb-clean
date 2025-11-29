import { useRouter } from 'next/router';

export default function PWANavbar() {
  const router = useRouter();

  const menuItems = [
    { label: '🏠 Dashboard', path: '/pwa' },
    { label: '🏢 Entreprises', path: '/pwa/entreprises' },
    { label: '✍️ Saisie', path: '/pwa/ecritures' },
    { label: '📋 Gestion Écritures', path: '/pwa/gestion-ecritures' },
    { label: '⚖️ Balance', path: '/pwa/balance-comptable' },
    { label: '📈 Balance Progressive', path: '/pwa/balance-progressive-comptable' },
    { label: '📥 Import FEC', path: '/pwa/fec' },
    { label: '📊 Import CSV', path: '/pwa/import-csv' },
    { label: '💾 Backup', path: '/pwa/backup' },
  ];

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Titre */}
          <div
            className="flex items-center cursor-pointer"
            onClick={() => router.push('/pwa')}
          >
            <h1 className="text-xl font-bold text-blue-600">ComptaWeb</h1>
          </div>

          {/* Menu desktop */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <button
                key={item.path}
                onClick={() => router.push(item.path)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  router.pathname === item.path
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Menu mobile */}
          <div className="md:hidden">
            <button
              onClick={() => {
                const menu = document.getElementById('mobile-menu');
                menu?.classList.toggle('hidden');
              }}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:bg-gray-100"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile dropdown */}
      <div id="mobile-menu" className="hidden md:hidden">
        <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
          {menuItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                router.push(item.path);
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium ${
                router.pathname === item.path
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
