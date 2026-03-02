'use client';
import AdminSidebar from './components/Sidebar';

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#f4f4f4]">
      <AdminSidebar />
      <main className="ml-64 flex-1 p-14 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
