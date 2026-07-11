import type { FormEvent } from 'react';
import type { AuthMode } from '@/hooks/useAuth';

type AuthScreenProps = {
  authMode: AuthMode;
  email: string;
  password: string;
  loading: boolean;
  error: string;
  message: string;
  onModeChange: (mode: AuthMode) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export function AuthScreen({
  authMode,
  email,
  password,
  loading,
  error,
  message,
  onModeChange,
  onEmailChange,
  onPasswordChange,
  onSubmit,
}: AuthScreenProps) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_35%),linear-gradient(135deg,_#020617,_#111827_55%,_#0f172a)] px-4 py-10 text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 lg:flex-row lg:items-center">
        <section className="flex-1 rounded-[2rem] border border-slate-800/80 bg-slate-900/70 p-8 shadow-2xl backdrop-blur">
          <div className="inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
            NewsHub
          </div>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
            Una experiencia de noticias simple, rápida y accesible.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-300">
            Inicia sesión para ver titulares, filtrar por categoría, buscar contenido y disfrutar de una lectura cómoda incluso sin conexión.
          </p>
        </section>

        <section className="w-full max-w-md rounded-[2rem] border border-slate-800 bg-white p-6 text-slate-900 shadow-2xl">
          <div className="mb-6 flex gap-2 rounded-full bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => onModeChange('login')}
              className={`flex-1 rounded-full px-4 py-2 font-semibold transition ${authMode === 'login' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
            >
              Iniciar sesión
            </button>
            <button
              type="button"
              onClick={() => onModeChange('register')}
              className={`flex-1 rounded-full px-4 py-2 font-semibold transition ${authMode === 'register' ? 'bg-slate-900 text-white' : 'text-slate-600'}`}
            >
              Registrarse
            </button>
          </div>

          <div className="mb-4">
            <h2 className="text-xl font-black">{authMode === 'login' ? 'Bienvenido de nuevo' : 'Crea tu cuenta'}</h2>
            <p className="mt-1 text-sm text-slate-500">
              {authMode === 'login'
                ? 'Accede a tus noticias favoritas y continúa desde donde lo dejaste.'
                : 'Regístrate para guardar tu experiencia y acceder a la lectura completa.'}
            </p>
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Correo electrónico
              <input
                type="email"
                required
                value={email}
                onChange={(event) => onEmailChange(event.target.value)}
                className="mt-1 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none ring-0 focus:border-cyan-500"
                placeholder="tu@email.com"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Contraseña
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(event) => onPasswordChange(event.target.value)}
                className="mt-1 w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none focus:border-cyan-500"
                placeholder="Mínimo 6 caracteres"
              />
            </label>

            {error ? <p className="rounded-2xl bg-rose-50 p-3 text-sm text-rose-700">{error}</p> : null}
            {message ? <p className="rounded-2xl bg-emerald-50 p-3 text-sm text-emerald-700">{message}</p> : null}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-cyan-600 px-4 py-3 font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? 'Procesando...' : authMode === 'login' ? 'Entrar' : 'Crear cuenta'}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
