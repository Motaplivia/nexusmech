'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="w-full bg-background border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="nexoMech Logo"
              width={120}
              height={50}
              className="object-contain"
            />
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-8">
            <Link
              href="/sobre"
              className="text-foreground hover:text-primary font-medium transition-colors"
            >
              Sobre
            </Link>

            <Link
              href="/registro"
              className="text-foreground hover:text-primary font-medium transition-colors"
            >
              Registro
            </Link>

            <Link
              href="/login"
              className="text-foreground hover:text-primary font-medium transition-colors"
            >
              Login
            </Link>
            <Link
              href="/registro"
              className="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Encomendar Serviço
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
