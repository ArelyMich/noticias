import type { Article } from '@/types/article';

type ArticleDetailProps = {
  article: Article | null;
  fontClass: string;
  isFavorite: boolean;
  onToggleFavorite: (article: Article) => void;
};

export function ArticleDetail({ article, fontClass, isFavorite, onToggleFavorite }: ArticleDetailProps) {
  if (!article) {
    return (
      <aside className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
        <p className="text-sm text-slate-500">Selecciona una noticia para leer el resumen completo.</p>
      </aside>
    );
  }

  return (
    <aside className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">Detalle</p>
        <button
          type="button"
          onClick={() => onToggleFavorite(article)}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-lg shadow-sm transition ${
            isFavorite ? 'bg-amber-400 text-white' : 'bg-slate-100 text-slate-500 hover:text-amber-500'
          }`}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      <h2 className={`mt-2 font-black leading-snug text-slate-900 ${fontClass}`}>{article.title}</h2>
      <p className="mt-3 text-sm text-slate-500">
        {article.author || article.source?.name || 'Fuente desconocida'} · {article.publishedAt || 'Fecha no disponible'}
      </p>
      <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-7 text-slate-700">
        {article.description || article.content || 'Sin contenido disponible para esta noticia.'}
      </div>
      <a href={article.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white">
        Leer artículo completo
      </a>
    </aside>
  );
}
