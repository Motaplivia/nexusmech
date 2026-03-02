'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function ResetarSenha() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      <header className="w-full bg-background border-b-[6px] border-primary py-4">
        <h1 className="text-center text-primary text-xl font-bold tracking-wide">
          Resetar Senha
        </h1>
      </header>

      <main className="flex-1 flex items-center justify-center p-10">
        <div className="w-[500px] h-[520px] bg-background border border-gray-200 rounded-lg shadow-sm p-12 flex flex-col justify-between">
          <div className="flex justify-center mb-6">
            <Image
              src="/logo.png"
              alt="nexoMech Logo"
              width={150}
              height={150}
            />
          </div>

          <form
            className="flex flex-col gap-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="Senha Atual"
                className="text-foreground font-medium"
              >
                Senha Atual
              </label>
              <input
                type="password"
                id="password"
                className="w-full border border-gray-300 rounded-md p-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="Nova Senha"
                className="text-foreground font-medium"
              >
                Nova Senha
              </label>
              <input
                type="password"
                id="password"
                className="w-full border border-gray-300 rounded-md p-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="Confirmar Senha"
                className="text-foreground font-medium"
              >
                Confirmar Senha
              </label>
              <input
                type="password"
                id="password"
                className="w-full border border-gray-300 rounded-md p-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <div className="flex justify-between items-center mt-4">
              <button
                type="button"
                className="cursor-pointer bg-danger hover:bg-danger-dark text-white px-8 py-2.5 rounded text-lg font-medium transition-colors w-[160px]"
                onClick={() => router.push('/')}
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-2.5 rounded text-lg font-medium transition-colors w-[160px] cursor-pointer"
              >
                Salvar
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
