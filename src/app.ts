import express from "express";
import cors from "cors";
import usersRoutes from "./users/user.routes";
import authRoutes from "./auth/auth.routes";
import medicationsRoutes from "./medications/medication.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use(cors());
app.use(express.json());


app.use("/users", usersRoutes);
app.use("/auth", authRoutes);
app.use("/medications", medicationsRoutes);


export default app;
