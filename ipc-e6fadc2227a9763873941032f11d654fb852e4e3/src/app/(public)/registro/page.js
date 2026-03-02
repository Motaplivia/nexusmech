'use client';
import React from 'react';
import Image from 'next/image';
export default function RegistrationPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {/* Header com borda inferior */}
      <header className="w-full bg-background border-b-[6px] border-primary py-4">
        <h1 className="text-center text-primary text-xl font-bold tracking-wide">
          Registro
        </h1>
      </header>

      <main className="flex-1 flex items-center justify-center p-10">
        <div className="w-[600px] bg-background border border-gray-200 rounded-lg shadow-sm p-10 flex flex-col">
          <div className="flex justify-center mb-6">
            <Image
              src="/logo.png"
              alt="nexoMech Logo"
              width={150}
              height={150}
            />
          </div>

          <form
            className="flex flex-col gap-5"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="name"
                className="text-foreground font-medium text-sm"
              >
                Nome
              </label>
              <input
                type="text"
                id="name"
                className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-foreground font-medium text-sm"
                >
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="nif"
                  className="text-foreground font-medium text-sm"
                >
                  NIF
                </label>
                <input
                  type="text"
                  id="nif"
                  className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="phone"
                  className="text-foreground font-medium text-sm"
                >
                  Telemóvel
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="password"
                  className="text-foreground font-medium text-sm"
                >
                  Senha
                </label>
                <input
                  type="password"
                  id="password"
                  className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="address"
                className="text-foreground font-medium text-sm"
              >
                Morada
              </label>
              <input
                type="text"
                id="address"
                className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <div className="text-left flex justify-end">
              <a
                href="/login"
                className="text-primary text-sm hover:underline font-medium"
              >
                Já tenho uma conta
              </a>
            </div>
            <div className="flex justify-between items-center mt-0">
              <button
                type="button"
                className="bg-danger hover:bg-danger-dark text-white px-8 py-2.5 rounded text-lg font-medium transition-colors min-w-[140px] cursor-pointer"
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-2.5 rounded text-lg font-medium transition-colors min-w-[200px] cursor-pointer"
              >
                Criar conta
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
