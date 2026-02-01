import { Request, Response } from "express";


 // POST /drugs/dose
 // con regla de 3 calcula la dosis
 
 
export const calculateDose = (req: Request, res: Response) => {
  const { desiredDose, availableDose, quantity } = req.body;

  if (!desiredDose || !availableDose || !quantity) {
    return res.status(400).json({
      message: "Faltan datos para calcular la dosis",
    });
  }

  const dose = (desiredDose / availableDose) * quantity;

  res.json({
    dose: Number(dose.toFixed(2)),
  });
};
