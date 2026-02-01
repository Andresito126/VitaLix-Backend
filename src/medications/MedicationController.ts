import { Request, Response } from "express";
import { prisma } from "../config/prisma";

// POST /medications
export const createMedication = async (req: Request, res: Response) => {
console.log("BODY:", req.body);
res.json({ body: req.body });
  try {
    const {
      name,
      concentrationMg,
      volumeMl,
      category,
      description,
      indications,
      contraindications,
    } = req.body;

    if (!name) {
      return res.status(400).json({ message: "El nombre es obligatorio" });
    }

    const medication = await prisma.medication.create({
      data: {
        name,
        concentrationMg,
        volumeMl,
        category,
        description,
        indications,
        contraindications,
      },
    });

    res.status(201).json(medication);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creando medicamento" });
  }
};

// GET /medications
export const getMedications = async (_req: Request, res: Response) => {
  try {
    const medications = await prisma.medication.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    res.json(medications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error obteniendo medicamentos" });
  }
};
