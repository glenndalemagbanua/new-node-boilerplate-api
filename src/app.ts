import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import routes from "./routes/index";
import { notFound } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/error";
import { logger } from "./utils/logger";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use((req, _res, next) => {
  logger.info({ method: req.method, url: req.url }, "incoming request");
  next();
});

app.use("/api", routes);
app.get("/health", (_req, res) => res.json({ status: "okay", note: "root health" }));

app.use(notFound);
app.use(errorHandler);

export default app;