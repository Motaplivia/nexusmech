'use client';
import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      <header className="w-full bg-background border-b-[6px] border-primary py-4">
        <h1 className="text-center text-primary text-xl font-bold tracking-wide">
          Log In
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
              <label htmlFor="email" className="text-foreground font-medium">
                E-mail
              </label>
              <input
                type="email"
                id="email"
                className="w-full border border-gray-300 rounded-md p-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-foreground font-medium">
                Senha
              </label>
              <input
                type="password"
                id="password"
                className="w-full border border-gray-300 rounded-md p-2.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
              />
            </div>

            <div className="flex justify-between">
              <a
                href="#"
                className="text-primary text-sm hover:underline font-medium"
              >
                Esqueceu a senha?
              </a>
              <a
                href="/registro"
                className="text-primary text-sm hover:underline font-medium"
              >
                Criar conta
              </a>
            </div>

            <div className="flex justify-between items-center mt-4">
              <button
                type="button"
                className="cursor-pointer bg-danger hover:bg-danger-dark text-white px-8 py-2.5 rounded text-lg font-medium transition-colors w-40"
                onClick={() => router.push('/')}
              >
                Cancelar
              </button>

              <button
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white px-8 py-2.5 rounded text-lg font-medium transition-colors w-40 cursor-pointer"
              >
                Entrar
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
