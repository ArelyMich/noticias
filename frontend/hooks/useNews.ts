import { useEffect, useState } from 'react';
import { API_BASE_URL, CACHE_KEY } from '@/lib/constants';
import type { Article } from '@/types/article';

export function useNews(token: string | null) {
  const [news, setNews] = useState<Article[]>([]);
  const [category, setCategory] = useState('general');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [fontSize, setFontSize] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // Restaura el caché guardado localmente al montar la app
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const storedCache = window.localStorage.getItem(CACHE_KEY);
    if (!storedCache) return;

    try {
      const parsed = JSON.parse(storedCache) as { articles?: Article[] };
      if (Array.isArray(parsed.articles)) {
        setNews(parsed.articles);
      }
    } catch {
      window.localStorage.removeItem(CACHE_KEY);
    }
  }, []);

  // Recarga las noticias cuando hay sesión activa o cambia la categoría
  useEffect(() => {
    if (token) {
      void loadNews();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, category]);

  async function loadNews() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/news?category=${category}&page=1`);
      const data = await response.json();

      if (!response.ok || !data?.success) {
        throw new Error(data?.message || 'No se pudieron cargar las noticias');
      }

      const articles = Array.isArray(data?.data?.articles) ? data.data.articles : [];
      setNews(articles);
      setSelectedArticle((current) => current ?? articles[0] ?? null);
      window.localStorage.setItem(CACHE_KEY, JSON.stringify({ articles }));

      if (articles.length) {
        setMessage('Noticias actualizadas correctamente');
      } else {
        setError('No se encontraron noticias para esta categoría.');
      }
    } catch (err) {
      const cached = window.localStorage.getItem(CACHE_KEY);
      if (cached) {
        try {
          const parsed = JSON.parse(cached) as { articles?: Article[] };
          if (Array.isArray(parsed.articles)) {
            setNews(parsed.articles);
            setSelectedArticle((current) => current ?? parsed.articles?.[0] ?? null);
            setError('Sin conexión. Se muestran noticias guardadas localmente.');
            return;
          }
        } catch {
          window.localStorage.removeItem(CACHE_KEY);
        }
      }

      setError(err instanceof Error ? err.message : 'Error al cargar noticias');
    } finally {
      setLoading(false);
    }
  }

  function changeFontSize(delta: number) {
    setFontSize((current) => Math.min(3, Math.max(1, current + delta)));
  }

  // Se llama al cerrar sesión o borrar la cuenta
  function clearNews(clearCache = false) {
    setNews([]);
    setSelectedArticle(null);

    if (clearCache && typeof window !== 'undefined') {
      window.localStorage.removeItem(CACHE_KEY);
    }
  }

  return {
    news,
    category,
    setCategory,
    selectedArticle,
    setSelectedArticle,
    fontSize,
    changeFontSize,
    loading,
    error,
    message,
    clearNews,
  };
}
