import { Router } from "express";
import { calculateDose } from "./DrugController";

const router = Router();

router.post("/dose", calculateDose);

export default router;
