import { useState } from 'react';
import Navbar from './Navbar.jsx';

export default function Layout({ pages }) {
  const [activePage, setActivePage] = useState('Dashboard');
  const ActivePage = pages[activePage];

  return (
    <div className="min-h-screen bg-white text-black">
      <Navbar activePage={activePage} onNavigate={setActivePage} />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <ActivePage />
      </main>
    </div>
  );
}
