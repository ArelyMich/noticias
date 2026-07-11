type DashboardHeaderProps = {
  search: string;
  onSearchChange: (value: string) => void;
  onFontSizeChange: (delta: number) => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
};

export function DashboardHeader({
  search,
  onSearchChange,
  onFontSizeChange,
  onLogout,
  onDeleteAccount,
}: DashboardHeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">NewsHub</p>
          <h1 className="text-2xl font-black">Tu panel de noticias</h1>
          <p className="mt-1 text-sm text-slate-500">Lectura rápida, búsqueda inteligente y acceso cómodo.</p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 shadow-sm">
            <span className="text-sm font-medium">Buscar</span>
            <input
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Palabra clave"
              className="w-40 bg-transparent outline-none"
            />
          </label>

          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1 shadow-sm">
            <button type="button" onClick={() => onFontSizeChange(-1)} className="rounded-full px-3 py-2 text-sm font-semibold">A−</button>
            <button type="button" onClick={() => onFontSizeChange(1)} className="rounded-full px-3 py-2 text-sm font-semibold">A+</button>
          </div>

          <div className="flex items-center gap-2">
            <button type="button" onClick={onLogout} className="rounded-full border border-slate-300 px-3 py-2 text-sm font-semibold">Cerrar sesión</button>
            <button type="button" onClick={onDeleteAccount} className="rounded-full bg-rose-600 px-3 py-2 text-sm font-semibold text-white">Eliminar cuenta</button>
          </div>
        </div>
      </div>
    </header>
  );
}
