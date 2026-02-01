import express from "express";
import { calculateAndSave } from "./CalculationController";

const router = express.Router();

router.post("/", calculateAndSave);

export default router;
