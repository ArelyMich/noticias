import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

const app = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json());

// Ruta de prueba
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API NewsHub funcionando correctamente",
    version: "1.0.0"
  });
});

export default app;