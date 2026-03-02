'use client';
import OficinaSidebar from './components/Sidebar';

export default function OficinaLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#f4f4f4]">
      <OficinaSidebar />
      <main className="ml-[235px] flex-1 p-12 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
