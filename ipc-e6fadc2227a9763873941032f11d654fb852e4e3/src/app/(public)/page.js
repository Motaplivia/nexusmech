'use client';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Hero Section */}
      <section className="relative bg-linear-to-br from-secondary to-primary text-white py-20 md:py-32 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              A Sua Oficina Conectada aos Melhores Clientes
            </h1>
            <p className="text-xl text-white/90">
              Plataforma completa que conecta clientes a oficinas certificadas
              para manutenção automotível rápida e confiável.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/registro"
                className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-medium transition-colors text-center"
              >
                Começar Agora
              </Link>
              <Link
                href="/planos"
                className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg text-lg font-medium transition-colors text-center"
              >
                Ver Planos
              </Link>
            </div>
          </div>

          <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden shadow-2xl">
            <div className="w-full h-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <svg
                className="w-32 h-32 text-white/50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-6 md:px-20 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-primary mb-2">500+</div>
            <div className="text-gray-600">Oficinas Parceiras</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">10k+</div>
            <div className="text-gray-600">Clientes Satisfeitos</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">50k+</div>
            <div className="text-gray-600">Serviços Realizados</div>
          </div>
          <div>
            <div className="text-4xl font-bold text-primary mb-2">4.8★</div>
            <div className="text-gray-600">Avaliação Média</div>
          </div>
        </div>
      </section>

      {/* Features for Clients */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary mb-4">
              Para Clientes
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Encontre oficinas certificadas, agende serviços e acompanhe tudo
              em tempo real
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Encontre Oficinas Certificadas
              </h3>
              <p className="text-gray-700">
                Pesquise oficinas próximas, veja avaliações de outros clientes e
                compare preços antes de agendar.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Agendamento Fácil
              </h3>
              <p className="text-gray-700">
                Reserve o seu serviço em poucos cliques, escolha data e horário
                que melhor se adequam à sua agenda.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">
                Acompanhamento em Tempo Real
              </h3>
              <p className="text-gray-700">
                Receba atualizações do progresso do seu serviço e histórico
                completo de manutenções do seu veículo.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/registro"
              className="inline-block bg-primary hover:bg-primary-dark text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Criar Conta como Cliente
            </Link>
          </div>
        </div>
      </section>

      {/* Features for Workshops */}
      <section className="py-16 px-6 md:px-20 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary mb-4">
              Para Oficinas
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Ferramentas completas para gerir o seu negócio e expandir a sua
              base de clientes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-tertiary/10 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-tertiary"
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
                Aumente a visibilidade da sua oficina e receba pedidos de novos
                clientes automaticamente.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-tertiary/10 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-tertiary"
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
                Gestão Completa
              </h3>
              <p className="text-gray-700">
                Organize agendamentos, orçamentos, estoque e equipe numa única
                plataforma intuitiva.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-tertiary/10 rounded-full flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8 text-tertiary"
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
                Aumente os Lucros
              </h3>
              <p className="text-gray-700">
                Relatórios detalhados e ferramentas de faturação para otimizar o
                desempenho financeiro.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              href="/planos"
              className="inline-block bg-tertiary hover:bg-tertiary/90 text-white px-8 py-3 rounded-lg font-medium transition-colors"
            >
              Ver Planos para Oficinas
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary mb-4">
              Como Funciona
            </h2>
            <p className="text-lg text-gray-700">Simples, rápido e eficiente</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-lg font-bold text-secondary mb-2">
                Crie uma Conta
              </h3>
              <p className="text-gray-700 text-sm">
                Registe-se gratuitamente como cliente ou oficina
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-lg font-bold text-secondary mb-2">
                Pesquise ou Receba
              </h3>
              <p className="text-gray-700 text-sm">
                Clientes encontram oficinas, oficinas recebem pedidos
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-lg font-bold text-secondary mb-2">
                Agende o Serviço
              </h3>
              <p className="text-gray-700 text-sm">
                Confirme data, horário e tipo de serviço necessário
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                4
              </div>
              <h3 className="text-lg font-bold text-secondary mb-2">
                Acompanhe e Avalie
              </h3>
              <p className="text-gray-700 text-sm">
                Monitore o progresso e avalie o serviço realizado
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-6 md:px-20 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-secondary mb-4">
              O Que Dizem Nossos Utilizadores
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                'Plataforma excelente! Encontrei uma oficina de confiança perto
                de casa e o serviço foi impecável.'
              </p>
              <div className="font-medium text-secondary">Maria Silva</div>
              <div className="text-sm text-gray-600">Cliente</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                'Desde que aderi, a minha oficina recebe muito mais clientes. A
                gestão ficou muito mais fácil!'
              </p>
              <div className="font-medium text-secondary">João Pereira</div>
              <div className="text-sm text-gray-600">Oficina AutoMaster</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                'Transparência total! Recebi orçamento antes de aprovar e
                acompanhei tudo pelo app. Recomendo!'
              </p>
              <div className="font-medium text-secondary">Ana Costa</div>
              <div className="text-sm text-gray-600">Cliente</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-6 md:px-20 bg-linear-to-r from-primary to-tertiary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto para Começar?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Junte-se a milhares de utilizadores satisfeitos e transforme a forma
            como cuida do seu veículo ou gere a sua oficina.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/registro"
              className="bg-white text-primary hover:bg-gray-100 px-10 py-4 rounded-lg text-lg font-medium transition-colors"
            >
              Criar Conta Gratuita
            </Link>
            <Link
              href="/sobre"
              className="bg-transparent border-2 border-white text-white hover:bg-white/10 px-10 py-4 rounded-lg text-lg font-medium transition-colors"
            >
              Saber Mais
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
