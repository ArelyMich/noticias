import { Request, Response } from "express";
import { getNews } from "../services/news.service";

export const fetchNews = async (
  req: Request,
  res: Response
) => {

  try {

    const category =
      req.query.category as string || "general";

    const page =
      Number(req.query.page) || 1;


    const news = await getNews(
      category,
      page
    );


    res.status(200).json({
      success: true,
      data: news
    });


  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Error al obtener noticias"
    });

  }
};