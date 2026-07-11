'use client';

import { AuthScreen } from '@/components/auth/AuthScreen';
import { Dashboard } from '@/components/dashboard/Dashboard';
import { useAuth } from '@/hooks/useAuth';
import { useFavorites } from '@/hooks/useFavorites';
import { useNews } from '@/hooks/useNews';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import type { Category } from '@/lib/constants';

export default function Home() {
  const isOffline = useOnlineStatus();
  const auth = useAuth();
  const news = useNews(auth.token);
  const favorites = useFavorites();

  function handleLogout() {
    auth.logout();
    news.clearNews();
  }

  async function handleDeleteAccount() {
    const success = await auth.deleteAccount();
    if (success) {
      news.clearNews(true);
    }
  }

  if (!auth.token) {
    return (
      <AuthScreen
        authMode={auth.authMode}
        email={auth.email}
        password={auth.password}
        loading={auth.loading}
        error={auth.error}
        message={auth.message}
        onModeChange={auth.setAuthMode}
        onEmailChange={auth.setEmail}
        onPasswordChange={auth.setPassword}
        onSubmit={auth.handleAuth}
      />
    );
  }

  return (
    <Dashboard
      news={news.news}
      favorites={favorites.favorites}
      selectedArticle={news.selectedArticle}
      category={news.category}
      fontSize={news.fontSize}
      isOffline={isOffline}
      loading={news.loading}
      error={news.error}
      message={news.message}
      userEmail={auth.userEmail}
      isFavorite={favorites.isFavorite}
      onToggleFavorite={favorites.toggleFavorite}
      onCategoryChange={(value: Category) => news.setCategory(value)}
      onFontSizeChange={news.changeFontSize}
      onSelectArticle={news.setSelectedArticle}
      onLogout={handleLogout}
      onDeleteAccount={handleDeleteAccount}
    />
  );
}
