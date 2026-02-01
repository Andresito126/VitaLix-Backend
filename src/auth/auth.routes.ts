import { Router } from "express";
import { login } from "./AuthController";

const router = Router();

router.post("/login", login);

export default router;