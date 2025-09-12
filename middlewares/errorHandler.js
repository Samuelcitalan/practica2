import { AppErrors } from "../utils/errors.js";

export const errorHandler = (err, req, res, next) => {
  console.error("❌ Error capturado:", err);

  if (err instanceof AppErrors) {
    return res.status(err.statusCode).json({
      error: err.name,
      message: err.message,
    });
  }

  // fallback para errores no controlados
  return res.status(500).json({
    error: "InternalServerError",
    message: "Ocurrió un error inesperado",
  });
};
