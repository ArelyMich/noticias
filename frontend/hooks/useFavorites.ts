import { useEffect, useState } from 'react';
import { FAVORITES_KEY } from '@/lib/constants';
import type { Article } from '@/types/article';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Article[]>([]);

  // Restaura los favoritos guardados al montar la app
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const stored = window.localStorage.getItem(FAVORITES_KEY);
    if (!stored) return;

    try {
      const parsed = JSON.parse(stored) as Article[];
      if (Array.isArray(parsed)) {
        setFavorites(parsed);
      }
    } catch {
      window.localStorage.removeItem(FAVORITES_KEY);
    }
  }, []);

  function persist(next: Article[]) {
    setFavorites(next);
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
  }

  function isFavorite(url: string) {
    return favorites.some((article) => article.url === url);
  }

  function toggleFavorite(article: Article) {
    if (isFavorite(article.url)) {
      persist(favorites.filter((fav) => fav.url !== article.url));
    } else {
      persist([article, ...favorites]);
    }
  }

  return { favorites, isFavorite, toggleFavorite };
}
