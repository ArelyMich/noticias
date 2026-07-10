import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import authRoutes from "./routes/auth.routes";
import newsRoutes from "./routes/news.routes";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/news", newsRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API NewsHub funcionando correctamente",
    version: "1.0.0"
  });
});

export default app;