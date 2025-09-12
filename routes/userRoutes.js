import { Router } from "express";
import {
  register,
  login,
  requestPasswordReset,
  resetPassword,
} from "../controllers/userController.js";

const router = Router();

// Registro
router.post("/register", register);

// Login
router.post("/login", login);

// Recuperación de contraseña
router.post("/forgot-password", requestPasswordReset);

// Reset de contraseña
router.post("/reset-password", resetPassword);

export default router;
