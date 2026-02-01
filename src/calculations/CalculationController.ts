import { Request, Response } from "express";
import { prisma } from "../config/prisma";



//Modulos:
const formulas = {
  
    //infusiones
    
  goteo_estandar: ({ volume, dropFactor, timeMinutes }: any) =>
    (volume * dropFactor) / timeMinutes,
  tiempo_infusion: ({ volume, mlPerHour }: any) => volume / mlPerHour,

  //farmacos
  regla3_dosis  : ({ desiredDose, availableDose, quantity }: any) =>
    (desiredDose / availableDose) * quantity,
};

type FormulaKeys = keyof typeof formulas;

export const calculateAndSave = async (req: Request, res: Response) => {
  try {
   
    const { userId, inputData } = req.body;
    const calculationTypeCode = req.body.calculationTypeCode as FormulaKeys;
    
    if (!userId || !calculationTypeCode || !inputData)
      return res.status(400).json({ message: "Faltan datos" });

    // calcula segun la form
    const formulaFn = formulas[calculationTypeCode];
    if (!formulaFn)
      return res.status(400).json({ message: "Tipo de cálculo no soportado" });

    const resultValue = formulaFn(inputData);

    //  aca guardaa en historial
const calculation = await prisma.calculationHistory.create({
      data: {
        user: { connect: { id: userId } }, 
        calculationType: { connect: { code: calculationTypeCode } },
        inputData,
        result: { value: Number(resultValue.toFixed(2)) },
      },
      include: { 
        calculationType: true,
        user: true 
      },
    });

    // para devolver el resultado y el historial creado
    res.status(201).json(calculation);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error procesando cálculo" });
  }
};
