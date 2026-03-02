'use client';
import Sidebar from './components/navbar';

export default function ClientLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#f4f4f4]">
      <Sidebar />
      <main className="ml-64 flex-1 p-12 transition-all duration-300 ease-in-out">
        {children}
      </main>
    </div>
  );
}
