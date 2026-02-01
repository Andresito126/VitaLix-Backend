import { Request, Response } from "express";
import { prisma } from "../config/prisma";


export const addCalculation = async (req: Request, res: Response) => {
  try {
    const { userId, calculationTypeId, inputData, result } = req.body;

    if (!userId || !calculationTypeId || !inputData || !result) {
      return res.status(400).json({ message: "Faltan datos" });
    }

    const calculation = await prisma.calculationHistory.create({
      data: {
        userId,
        calculationTypeId,
        inputData,
        result,
      },
    });

    res.status(201).json(calculation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error guardando cálculo" });
  }
};


//  GET /history/:userId


export const getUserHistory = async (req: Request, res: Response) => {
  try {
    let { userId } = req.params;

    if (Array.isArray(userId)) userId = userId[0];
    
    const history = await prisma.calculationHistory.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { calculationType: true },
    });

    res.json(history);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error obteniendo historial" });
  }
};
