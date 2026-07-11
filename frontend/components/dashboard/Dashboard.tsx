import { useMemo, useState } from 'react';
import { CATEGORIES, CATEGORY_LABELS, type Category } from '@/lib/constants';
import type { Article } from '@/types/article';
import { DashboardHeader } from './DashboardHeader';
import { NewsCard } from './NewsCard';
import { ArticleDetail } from './ArticleDetail';

type DashboardProps = {
  news: Article[];
  favorites: Article[];
  selectedArticle: Article | null;
  category: string;
  fontSize: number;
  isOffline: boolean;
  loading: boolean;
  error: string;
  message: string;
  userEmail: string;
  isFavorite: (url: string) => boolean;
  onToggleFavorite: (article: Article) => void;
  onCategoryChange: (value: Category) => void;
  onFontSizeChange: (delta: number) => void;
  onSelectArticle: (article: Article) => void;
  onLogout: () => void;
  onDeleteAccount: () => void;
};

export function Dashboard({
  news,
  favorites,
  selectedArticle,
  category,
  fontSize,
  isOffline,
  loading,
  error,
  message,
  userEmail,
  isFavorite,
  onToggleFavorite,
  onCategoryChange,
  onFontSizeChange,
  onSelectArticle,
  onLogout,
  onDeleteAccount,
}: DashboardProps) {
  const [search, setSearch] = useState('');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const fontClass = fontSize === 1 ? 'text-base' : fontSize === 2 ? 'text-lg' : 'text-xl';

  const sourceNews = showFavoritesOnly ? favorites : news;

  const filteredNews = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return sourceNews;

    return sourceNews.filter((article) => {
      const haystack = `${article.title} ${article.description || ''} ${article.content || ''}`.toLowerCase();
      return haystack.includes(query);
    });
  }, [sourceNews, search]);

  function handleCategoryClick(item: Category) {
    setShowFavoritesOnly(false);
    onCategoryChange(item);
  }

  return (
    <main className="min-h-screen bg-[linear-gradient(135deg,_#f8fafc_0%,_#eef2ff_100%)] text-slate-900">
      <DashboardHeader
        search={search}
        onSearchChange={setSearch}
        onFontSizeChange={onFontSizeChange}
        onLogout={onLogout}
        onDeleteAccount={onDeleteAccount}
      />

      <section className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 lg:flex-row lg:px-6">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => handleCategoryClick(item)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${!showFavoritesOnly && category === item ? 'bg-slate-900 text-white shadow-sm' : 'bg-white text-slate-700 shadow-sm'}`}
            >
              {CATEGORY_LABELS[item]}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setShowFavoritesOnly((current) => !current)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${showFavoritesOnly ? 'bg-amber-400 text-white shadow-sm' : 'bg-white text-slate-700 shadow-sm'}`}
          >
            ★ Favoritos {favorites.length ? `(${favorites.length})` : ''}
          </button>
        </div>

        <div className="ml-auto flex items-center gap-2 text-sm text-slate-600">
          <span className={`h-2.5 w-2.5 rounded-full ${isOffline ? 'bg-amber-500' : 'bg-emerald-500'}`} />
          {isOffline ? 'Modo sin conexión' : 'En línea'}
          <span className="text-slate-400">• {userEmail || 'Usuario'}</span>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-10 lg:grid-cols-[1.35fr_0.85fr] lg:px-6">
        <div className="space-y-4">
          <div className="rounded-[1.5rem] border border-slate-200 bg-gradient-to-r from-slate-900 to-cyan-700 p-5 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-200">Vista previa</p>
            <h2 className="mt-2 text-xl font-black">
              {showFavoritesOnly
                ? `Tus favoritos · ${filteredNews.length} artículos`
                : `Mostrando ${CATEGORY_LABELS[category as Category] ?? category} · ${filteredNews.length} artículos`}
            </h2>
            <p className="mt-2 text-sm text-slate-200">Explora titulares, cambia el tamaño de letra y selecciona una noticia para leer el detalle.</p>
          </div>

          {error ? <p className="rounded-2xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{error}</p> : null}
          {message ? <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{message}</p> : null}

          {loading && !showFavoritesOnly && !news.length ? (
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-6 text-sm text-slate-600 shadow-sm">Cargando noticias...</div>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2">
            {filteredNews.map((article, index) => (
              <NewsCard
                key={`${article.url}-${index}`}
                article={article}
                fontClass={fontClass}
                isFavorite={isFavorite(article.url)}
                onSelect={onSelectArticle}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>

          {!filteredNews.length && !loading ? (
            <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-600 shadow-sm">
              {showFavoritesOnly ? 'Aún no tienes noticias guardadas en favoritos.' : 'No hay noticias para mostrar con ese filtro.'}
            </div>
          ) : null}
        </div>

        <ArticleDetail
          article={selectedArticle}
          fontClass={fontClass}
          isFavorite={selectedArticle ? isFavorite(selectedArticle.url) : false}
          onToggleFavorite={onToggleFavorite}
        />
      </section>
    </main>
  );
}