class AppErrors extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
  }
}

// Error para autenticación
class AuthError extends AppErrors {
  constructor(message = "Error de autenticación") {
    super(message, 401);
  }
}

// Error para peticiones inválidas
class BadRequestError extends AppErrors {
  constructor(message = "Solicitud inválida") {
    super(message, 400);
  }
}

// Error para recursos no encontrados
class NotFoundError extends AppErrors {
  constructor(message = "Recurso no encontrado") {
    super(message, 404);
  }
}

export { 
    AppErrors, 
    AuthError, 
    BadRequestError, 
    NotFoundError 
};
