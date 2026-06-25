import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger.js";

import quoteRoutes from "./routes/quote.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.get("/", (_, res) => {
  res.json({
    success: true,
    message: "Quote Management API is running 🚀",
  });
});

app.use("/quotes", quoteRoutes);
app.use(errorHandler);
export default app;