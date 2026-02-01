import { Request, Response } from "express";
import { prisma } from "../config/prisma";

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email y password requeridos" });
    }

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    if (user.passwordHash !== password) {
      return res.status(401).json({ message: "Password incorrecto" });
    }

    // quitoare el passwor de la respuesta
    const { passwordHash, ...safeUser } = user;

    res.json({
      message: "Login exitoso",
      user: safeUser,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en login" });
  }
};
