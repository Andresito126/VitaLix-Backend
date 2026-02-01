import { Router } from "express";
import { addCalculation, getUserHistory } from "./HistoryController";

const router = Router();

router.post("/", addCalculation);
router.get("/:userId", getUserHistory);

export default router;
