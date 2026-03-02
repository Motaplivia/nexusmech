'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Hero Section */}
      <section className="bg-gray-50 py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative h-[300px] md:h-[400px]">
            <Image
              src="/mecanico.png"
              alt="Mecânico trabalhando"
              fill
              className="object-cover rounded-lg shadow-lg"
            />
          </div>

          <div className="flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary">
              Manutenção Automotível Simplificada e Confiável
            </h1>
            <p className="text-lg text-gray-700">
              Conectamos clientes a oficinas certificadas para serviços rápidos
              e de alta qualidade
            </p>
            <div className="flex gap-4 mt-4">
              <Link
                href="/registro"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors"
              >
                Criar conta
              </Link>
              <Link
                href="/planos"
                className="bg-white hover:bg-gray-50 text-primary border-2 border-primary px-8 py-3 rounded-lg text-lg font-medium transition-colors"
              >
                Sou uma oficina
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Para Clientes Section */}
      <section className="py-16 px-6 md:px-20 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary mb-12">
            Para clientes
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Serviços de Qualidade
              </h3>
              <p className="text-gray-700">
                Oficinas certificadas e avaliadas por clientes reais
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Preços Transparentes
              </h3>
              <p className="text-gray-700">
                Receba orçamentos claros antes de aprovar qualquer serviço
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Processos Rápidos
              </h3>
              <p className="text-gray-700">
                Marque, acompanhe e conclua o seu serviço de forma simples
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Para Oficina Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary mb-12">
            Para Oficina
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-tertiary/10 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-tertiary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Mais Clientes
              </h3>
              <p className="text-gray-700">
                Receba pedidos de clientes próximos prontos para agendar
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-tertiary/10 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-tertiary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Gestão Inteligente
              </h3>
              <p className="text-gray-700">
                Ferramentas integradas para orçamentos, serviços e faturação
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-tertiary/10 rounded-full flex items-center justify-center mb-4">
                <svg
                  className="w-6 h-6 text-tertiary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Destaque no Mercado
              </h3>
              <p className="text-gray-700">
                Ser reconhecida como oficina recomendada e de confiança
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-6 md:px-20 bg-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            Pronto para começar?
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Tens alguma dúvida?{' '}
            <Link
              href="/contato"
              className="text-primary hover:underline font-medium"
            >
              Contacta-nos
            </Link>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/registro"
              className="bg-primary hover:bg-primary-dark text-white px-10 py-4 rounded-lg text-lg font-medium transition-colors"
            >
              Criar Conta
            </Link>
            <Link
              href="/planos"
              className="bg-white hover:bg-gray-50 text-primary border-2 border-primary px-10 py-4 rounded-lg text-lg font-medium transition-colors"
            >
              Ver Planos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
