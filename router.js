import { Router } from "express";
import userRoutes from "./routes/userRoutes.js";

const router = Router();

// prefijo de rutas de usuario
router.use("/users", userRoutes);

export default router;
