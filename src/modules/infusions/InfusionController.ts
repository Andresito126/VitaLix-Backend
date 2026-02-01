import { Request, Response } from "express";


 // POST /infusions/goteo
 
export const calculateGoteo = (req: Request, res: Response) => {
  const { volume, dropFactor, timeMinutes } = req.body;

  if (!volume || !dropFactor || !timeMinutes) {
    return res.status(400).json({
      message: "Faltan datos para calcular el goteo",
    });
  }

  const gttPerMinute = (volume * dropFactor) / timeMinutes;

  res.json({
    gttPerMinute: Number(gttPerMinute.toFixed(2)),
  });
};


 // POST /infusions/tiempo
 
export const calculateInfusionTime = (req: Request, res: Response) => {
  const { volume, mlPerHour } = req.body;

  if (!volume || !mlPerHour) {
    return res.status(400).json({
      message: "Faltan datos para calcular el tiempo de infusión",
    });
  }

  const hours = volume / mlPerHour;

  res.json({
    hours: Number(hours.toFixed(2)),
  });
};
