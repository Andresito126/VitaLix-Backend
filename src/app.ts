import express from "express";
import cors from "cors";
import usersRoutes from "./users/user.routes";
import authRoutes from "./auth/auth.routes";
import medicationsRoutes from "./medications/medication.routes";
import historyRoutes from "./history/History.routes";
import infusionsRoutes from "./modules/infusions/Infusion.routes";
import drugsRoutes from "./modules/drugs/Drug.routes";
import { calculateAndSave } from "./calculations/CalculationController";


const app = express();

app.use(cors());
app.use(express.json());


app.use("/users", usersRoutes);
app.use("/auth", authRoutes);
app.use("/medications", medicationsRoutes);
app.use("/history", historyRoutes);
app.use("/calculations", calculateAndSave);

//calculos
app.use("/infusions", infusionsRoutes);
app.use("/drugs", drugsRoutes);



export default app;
