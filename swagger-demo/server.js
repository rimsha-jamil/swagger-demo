import express from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import userRoutes from "./routes/userRoutes.js";

const app = express();
app.use(express.json());

// --- Swagger Setup ---
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "User API Documentation",
      version: "1.0.0",
      description: "Simple API documentation using Swagger",
    },
    servers: [{ url: "http://localhost:3002" }],
  },
  apis: ["./routes/*.js"], // path to your route files
};

const swaggerSpec = swaggerJsdoc(options);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// --- Routes ---
app.use("/api/users", userRoutes);

// --- Start Server ---
app.listen(3002, () => console.log("🚀 Server running at http://localhost:3002"));
console.log("📘 Swagger Docs at http://localhost:3002/api-docs");
