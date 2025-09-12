import { users, tokens } from "../data/database.js";
import { AuthError, BadRequestError, NotFoundError } from "../utils/errors.js";
import { v4 as uuidv4 } from "uuid";

/**
 * Registro de usuario
 */
export const register = (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new BadRequestError("Email y contraseña son obligatorios");
    }

    const userExists = users.find((u) => u.email === email);
    if (userExists) {
      throw new BadRequestError("El usuario ya existe");
    }

    const newUser = {
      id: users.length + 1,
      email,
      password, // en práctica: plano. En producción: bcrypt.hash()
    };

    users.push(newUser);

    return res.status(201).json({ message: "Usuario registrado", user: newUser });
  } catch (err) {
    next(err);
  }
};

/**
 * Login
 */
export const login = (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new BadRequestError("Email y contraseña son obligatorios");
    }

    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      throw new AuthError("Credenciales incorrectas");
    }

    return res.json({ message: "Login exitoso", user });
  } catch (err) {
    next(err);
  }
};

/**
 * Solicitud de recuperación de contraseña
 */
export const requestPasswordReset = (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      throw new BadRequestError("El email es obligatorio");
    }

    const user = users.find((u) => u.email === email);
    if (!user) {
      throw new NotFoundError("Usuario no encontrado");
    }

    // generar token seguro
    const token = uuidv4();
    const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutos

    tokens.push({
      token,
      userId: user.id,
      createdAt: Date.now(),
      expiresAt,
      used: false,
    });

    // simulación de envío de correo
    const resetLink = `http://localhost:3000/users/reset-password?token=${token}`;

    return res.json({
      message: "Solicitud de recuperación generada",
      resetLink,
    });
  } catch (err) {
    next(err);
  }
};

/**
 * Reset de contraseña
 */
export const resetPassword = (req, res, next) => {
  try {
    const { token } = req.query;
    const { password } = req.body;

    if (!token) {
      throw new BadRequestError("El token es obligatorio");
    }
    if (!password) {
      throw new BadRequestError("La nueva contraseña es obligatoria");
    }

    const tokenData = tokens.find((t) => t.token === token);

    if (!tokenData) {
      throw new BadRequestError("Token inválido");
    }

    if (tokenData.used) {
      throw new BadRequestError("Token ya usado");
    }

    if (Date.now() > tokenData.expiresAt) {
      throw new BadRequestError("Token expirado");
    }

    // actualizar contraseña
    const user = users.find((u) => u.id === tokenData.userId);
    if (!user) {
      throw new NotFoundError("Usuario no encontrado");
    }

    user.password = password;

    // marcar token como usado
    tokenData.used = true;

    return res.json({ message: "Contraseña actualizada con éxito" });
  } catch (err) {
    next(err);
  }
};
