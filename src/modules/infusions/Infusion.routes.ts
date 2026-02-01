import { Router } from "express";
import {
  calculateGoteo,
  calculateInfusionTime,
} from "./InfusionController";

const router = Router();

router.post("/goteo", calculateGoteo);
router.post("/tiempo", calculateInfusionTime);

export default router;
