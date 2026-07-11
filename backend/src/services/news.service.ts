import axios from "axios";

const buildFallbackArticles = (category: string) => [
  {
    title: `Destacados de ${category}`,
    description: "No se pudo consultar la fuente externa, pero la aplicación ya está lista para mostrar noticias de respaldo.",
    content: "Este contenido se muestra para mantener la experiencia del usuario activa cuando la API externa no responde o no está configurada.",
    url: "https://example.com",
    urlToImage: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=800&q=80",
    author: "NewsHub",
    publishedAt: new Date().toISOString(),
    source: { name: "NewsHub Demo" }
  }
];

export const getNews = async (
  category: string = "general",
  page: number = 1
) => {
  const API_KEY = process.env.NEWS_API_KEY?.trim();

  if (!API_KEY) {
    return {
      articles: buildFallbackArticles(category)
    };
  }

  try {
    const response = await axios.get(
      "https://newsapi.org/v2/top-headlines",
      {
        timeout: 10000,
        params: {
          country: "us",
          category,
          pageSize: 9,
          page,
          apiKey: API_KEY
        }
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error al consultar NewsAPI:", error);

    return {
      articles: buildFallbackArticles(category)
    };
  }
};