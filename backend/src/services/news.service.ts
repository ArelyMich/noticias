import axios from "axios";

export const getNews = async (
  category: string = "general",
  page: number = 1
) => {

  const API_KEY = process.env.NEWS_API_KEY;

  if (!API_KEY) {
    throw new Error("NEWS_API_KEY no configurada");
  }

  const response = await axios.get(
    "https://newsapi.org/v2/top-headlines",
    {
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
};