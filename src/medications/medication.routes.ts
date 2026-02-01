import { Router } from "express";
import {
  createMedication,
  getMedications,
} from "./MedicationController";

const router = Router();

router.post("/", createMedication);
router.get("/", getMedications);

export default router;
