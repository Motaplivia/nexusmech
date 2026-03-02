'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import {
  LayoutDashboard,
  Users,
  Car,
  ShoppingBag,
  FileText,
  Settings,
  UserCog,
  Wrench,
} from 'lucide-react';

const AdminSidebarItem = ({ icon: Icon, label, isActive, href }) => (
  <Link
    href={href}
    className={`
      w-full flex items-center gap-4 px-6 py-4 cursor-pointer transition-all duration-200 text-left
      ${
        isActive
          ? 'text-white font-semibold'
          : 'text-blue-100 hover:text-white hover:bg-white/10'
      }
    `}
  >
    <Icon size={22} className="shrink-0" />
    <span className="text-sm tracking-wide">{label}</span>
  </Link>
);

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-primary flex flex-col shadow-xl z-50">
      {/* Logo Area */}
      <div className="h-24 bg-white flex items-center px-6 shrink-0">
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
      <nav className="flex-1 py-6 flex flex-col gap-1 overflow-y-auto">
        <AdminSidebarItem
          icon={LayoutDashboard}
          label="Dashboard"
          isActive={pathname === '/admin'}
          href="/admin"
        />
        <AdminSidebarItem
          icon={Users}
          label="Clientes"
          isActive={pathname.startsWith('/admin/clientes')}
          href="/admin/clientes"
        />
        <AdminSidebarItem
          icon={Car}
          label="Veículos"
          isActive={pathname.startsWith('/admin/veiculos')}
          href="/admin/veiculos"
        />
        <AdminSidebarItem
          icon={ShoppingBag}
          label="Estoque"
          isActive={pathname.startsWith('/admin/estoque')}
          href="/admin/estoque"
        />
        <AdminSidebarItem
          icon={FileText}
          label="Financeiro"
          isActive={pathname.startsWith('/admin/financeiro')}
          href="/admin/financeiro"
        />
        <AdminSidebarItem
          icon={UserCog}
          label="Funcionários"
          isActive={pathname.startsWith('/admin/equipe')}
          href="/admin/equipe"
        />
        <AdminSidebarItem
          icon={Wrench}
          label="Catálogo"
          isActive={pathname.startsWith('/admin/catalogo')}
          href="/admin/catalogo"
        />
      </nav>

      {/* Botão de Definições (Fixo no rodapé com fundo escuro) */}
      <div className="mt-auto">
        <Link
          href="/admin/config"
          className="w-full flex items-center gap-4 px-6 py-5 bg-secondary text-white hover:bg-[#0d3756] transition-colors text-left"
        >
          <Settings size={22} />
          <span className="text-lg font-medium">Definições</span>
        </Link>
      </div>
    </aside>
  );
}
