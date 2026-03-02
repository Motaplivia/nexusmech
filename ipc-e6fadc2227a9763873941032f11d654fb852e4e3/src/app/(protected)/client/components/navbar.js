'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Home, Car, Calendar, FileText, User } from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, isActive, href }) => (
  <Link
    href={href}
    className={`
      w-full flex items-center gap-3 px-6 py-4 cursor-pointer transition-all duration-200 border-l-4 text-left
      ${
        isActive
          ? 'bg-secondary border-tertiary'
          : 'border-transparent hover:bg-primary-dark'
      }
    `}
  >
    <Icon size={20} className="text-white shrink-0" />
    <span className="text-white font-medium text-sm">{label}</span>
  </Link>
);

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-primary flex flex-col shadow-xl z-50">
      <div className="h-20 bg-background flex items-center px-6 border-b border-gray-100 shrink-0">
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

      <nav className="flex-1 py-8 flex flex-col gap-1 overflow-y-auto">
        <SidebarItem
          icon={Home}
          label="Início"
          isActive={pathname === '/client'}
          href="/client"
        />
        <SidebarItem
          icon={Car}
          label="Veículos"
          isActive={pathname.startsWith('/client/veiculos')}
          href="/client/veiculos"
        />
        <SidebarItem
          icon={Calendar}
          label="Agendamentos"
          isActive={pathname.startsWith('/client/agendamentos')}
          href="/client/agendamentos"
        />
        <SidebarItem
          icon={FileText}
          label="Financeiro"
          isActive={pathname.startsWith('/client/financeiro')}
          href="/client/financeiro"
        />
      </nav>

      <Link
        href="/client/perfil"
        className="p-6 mt-auto border-t border-primary-dark block hover:bg-primary-dark transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-primary shadow-sm">
            <User size={20} />
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-white font-medium text-sm truncate">
              David Moreira
            </span>
            <span className="text-blue-200 text-xs truncate">
              Editar Perfil
            </span>
          </div>
        </div>
      </Link>
    </aside>
  );
}
