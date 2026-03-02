'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export default function PlanosPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const plans = [
    {
      name: 'Básico',
      price: '49',
      description: 'Ideal para oficinas pequenas iniciando na plataforma',
      features: [
        { text: 'Até 50 agendamentos/mês', included: true },
        { text: 'Gestão de orçamentos', included: true },
        { text: 'Histórico de serviços', included: true },
        { text: 'Suporte por e-mail', included: true },
        { text: 'Relatórios básicos', included: true },
        { text: 'Gestão de estoque', included: false },
        { text: 'Múltiplos utilizadores', included: false },
        { text: 'Suporte prioritário', included: false },
      ],
      color: 'primary',
      popular: false,
    },
    {
      name: 'Profissional',
      price: '99',
      description: 'Perfeito para oficinas em crescimento',
      features: [
        { text: 'Até 200 agendamentos/mês', included: true },
        { text: 'Gestão de orçamentos', included: true },
        { text: 'Histórico de serviços', included: true },
        { text: 'Suporte por e-mail', included: true },
        { text: 'Relatórios avançados', included: true },
        { text: 'Gestão de estoque', included: true },
        { text: 'Até 5 utilizadores', included: true },
        { text: 'Suporte prioritário', included: false },
      ],
      color: 'tertiary',
      popular: true,
    },
    {
      name: 'Empresarial',
      price: '199',
      description: 'Para grandes oficinas com alto volume',
      features: [
        { text: 'Agendamentos ilimitados', included: true },
        { text: 'Gestão de orçamentos', included: true },
        { text: 'Histórico de serviços', included: true },
        { text: 'Suporte 24/7', included: true },
        { text: 'Relatórios personalizados', included: true },
        { text: 'Gestão de estoque avançada', included: true },
        { text: 'Utilizadores ilimitados', included: true },
        { text: 'Suporte prioritário', included: true },
      ],
      color: 'secondary',
      popular: false,
    },
  ];

  const faqs = [
    {
      question: 'Posso mudar de plano a qualquer momento?',
      answer:
        'Sim! Pode fazer upgrade ou downgrade do seu plano a qualquer momento. As mudanças entram em vigor no próximo ciclo de faturação.',
    },
    {
      question: 'Existe período de fidelização?',
      answer:
        'Não. Todos os nossos planos são mensais e pode cancelar quando quiser, sem qualquer penalização.',
    },
    {
      question: 'O que acontece se exceder o limite de agendamentos?',
      answer:
        'Receberá uma notificação quando estiver próximo do limite. Caso exceda, pode fazer upgrade do plano ou aguardar o próximo mês.',
    },
    {
      question: 'Oferecem descontos para pagamento anual?',
      answer:
        'Sim! Oferecemos 15% de desconto para clientes que optam pelo pagamento anual. Entre em contacto para mais detalhes.',
    },
    {
      question: 'Existe um período de teste gratuito?',
      answer:
        'Sim! Oferecemos 14 dias de teste gratuito no plano Profissional para que possa experimentar todas as funcionalidades.',
    },
    {
      question: 'Como funciona o suporte técnico?',
      answer:
        'O plano Básico inclui suporte por e-mail em horário comercial. Os planos Profissional e Empresarial têm suporte prioritário, sendo que o Empresarial inclui suporte 24/7.',
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Header */}
      <section className="bg-gray-50 py-16 px-6 md:px-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">
            Planos e Preços
          </h1>
          <p className="text-lg text-gray-700">
            Escolha o plano ideal para a sua oficina e comece a crescer hoje
            mesmo
          </p>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-lg shadow-lg border-2 ${
                  plan.popular ? 'border-tertiary' : 'border-gray-200'
                } p-8 hover:shadow-xl transition-shadow`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-tertiary text-white px-6 py-1 rounded-full text-sm font-medium">
                    Mais Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-secondary mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {plan.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-primary">
                      €{plan.price}
                    </span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <svg
                          className="w-5 h-5 text-tertiary shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      ) : (
                        <svg
                          className="w-5 h-5 text-gray-300 shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M6 18L18 6M6 6l12 12"
                          />
                        </svg>
                      )}
                      <span
                        className={`text-sm ${
                          feature.included ? 'text-foreground' : 'text-gray-400'
                        }`}
                      >
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    plan.popular
                      ? 'bg-tertiary hover:bg-tertiary/90 text-white'
                      : 'bg-primary hover:bg-primary-dark text-white'
                  }`}
                >
                  Começar Agora
                </button>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-600 mt-8">
            Todos os planos incluem atualizações gratuitas e sem custos de
            configuração
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-6 md:px-20 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-secondary mb-12">
            Perguntas Frequentes
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium text-foreground pr-4">
                    {faq.question}
                  </span>
                  <svg
                    className={`w-5 h-5 text-primary shrink-0 transition-transform ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-4 text-gray-700">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 md:px-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Precisa de um Plano Personalizado?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Para oficinas com necessidades específicas, oferecemos soluções à
            medida. Entre em contacto connosco para um orçamento personalizado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contato"
              className="bg-white text-primary hover:bg-gray-100 px-10 py-4 rounded-lg text-lg font-medium transition-colors"
            >
              Solicitar Orçamento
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

      {/* Additional Benefits */}
      <section className="py-16 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-secondary mb-12">
            Incluído em Todos os Planos
          </h2>

          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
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
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-foreground mb-2">Segurança SSL</h3>
              <p className="text-sm text-gray-600">
                Proteção total dos seus dados
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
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
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-foreground mb-2">
                Backups Diários
              </h3>
              <p className="text-sm text-gray-600">Seus dados sempre seguros</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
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
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-foreground mb-2">Personalizável</h3>
              <p className="text-sm text-gray-600">Adapte à sua oficina</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-foreground mb-2">Rápido</h3>
              <p className="text-sm text-gray-600">
                Interface ágil e eficiente
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
