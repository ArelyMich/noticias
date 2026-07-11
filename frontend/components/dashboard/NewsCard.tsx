import type { Article } from '@/types/article';

type NewsCardProps = {
  article: Article;
  fontClass: string;
  isFavorite: boolean;
  onSelect: (article: Article) => void;
  onToggleFavorite: (article: Article) => void;
};

export function NewsCard({ article, fontClass, isFavorite, onSelect, onToggleFavorite }: NewsCardProps) {
  return (
    <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onToggleFavorite(article);
        }}
        aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        className={`absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full text-lg shadow-sm transition ${
          isFavorite ? 'bg-amber-400 text-white' : 'bg-white/90 text-slate-500 hover:text-amber-500'
        }`}
      >
        {isFavorite ? '★' : '☆'}
      </button>

      <button type="button" onClick={() => onSelect(article)} className="block w-full text-left">
        <img
          src={article.urlToImage || 'https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=800&q=80'}
          alt={article.title}
          className="h-40 w-full object-cover"
          loading="lazy"
        />
        <div className="p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-600">{article.source?.name || 'Fuente'}</p>
          <h2 className={`font-bold leading-snug text-slate-900 ${fontClass}`}>{article.title}</h2>
          <p className="mt-3 text-sm text-slate-600">{article.description || 'Sin descripción disponible.'}</p>
        </div>
      </button>
    </div>
  );
}