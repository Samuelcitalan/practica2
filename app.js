import express from "express";
import router from "./router.js";
import dotenv from "dotenv";
import { errorHandler } from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(router);

// Middleware de errores al final
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Servidor escuchando en el puerto 3000");
});
