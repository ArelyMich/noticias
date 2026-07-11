export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const CACHE_KEY = 'news_cache';
export const TOKEN_KEY = 'news_token';
export const USER_KEY = 'news_user';
export const FAVORITES_KEY = 'news_favorites';

export const CATEGORIES = ['general', 'technology', 'sports', 'business'] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABELS: Record<Category, string> = {
  general: 'General',
  technology: 'Tecnología',
  sports: 'Deportes',
  business: 'Negocios',
};
