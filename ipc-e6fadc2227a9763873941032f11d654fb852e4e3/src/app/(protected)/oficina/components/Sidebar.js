'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Home, Calendar, ClipboardList, Settings } from 'lucide-react';

const OficinaSidebarItem = ({ icon: Icon, label, isActive, href }) => (
  <Link
    href={href}
    className={`
      w-full flex items-center gap-4 px-6 py-4 cursor-pointer transition-all duration-200 text-left
      ${
        isActive
          ? 'bg-[#003d6b] text-white font-semibold'
          : 'text-blue-100 hover:text-white hover:bg-white/10'
      }
    `}
  >
    <Icon size={22} className="shrink-0" />
    <span className="text-base tracking-wide">{label}</span>
  </Link>
);

export default function OficinaSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-[235px] bg-primary flex flex-col shadow-xl z-50">
      {/* Logo Area */}
      <div className="h-16 bg-white flex items-center px-6 shrink-0">
        <div className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="nexoMech Solutions"
            width={190}
            height={190}
            className="shrink-0"
          />
        </div>
      </div>

      {/* Menu Principal */}
      <nav className="flex-1 py-6 flex flex-col overflow-y-auto">
        <OficinaSidebarItem
          icon={Home}
          label="Início"
          isActive={pathname === '/oficina'}
          href="/oficina"
        />
        <OficinaSidebarItem
          icon={Calendar}
          label="Agendamentos"
          isActive={pathname.startsWith('/oficina/agenda')}
          href="/oficina/agenda"
        />
        <OficinaSidebarItem
          icon={ClipboardList}
          label="Histórico"
          isActive={pathname.startsWith('/oficina/historico')}
          href="/oficina/historico"
        />
      </nav>

      {/* User Info - David Moreira */}
      <Link href="/oficina/perfil">
        <div className="bg-primary border-t border-white/20 px-6 py-5 flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shrink-0">
            <span className="text-primary font-bold text-lg">DM</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium text-sm truncate">
              David Moreira
            </p>
          </div>
        </div>
      </Link>
    </aside>
  );
}
