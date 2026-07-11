export type Article = {
  title: string;
  description?: string;
  content?: string;
  url: string;
  urlToImage?: string;
  author?: string;
  publishedAt?: string;
  source?: {
    name?: string;
  };
};
