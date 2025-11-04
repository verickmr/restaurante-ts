// src/routes/index.ts
import { Router } from "express";
import dashboardRoutes from "./dashboard";

const router = Router();

router.use("/dashboard", dashboardRoutes); // todas as rotas do dashboard ficam sob /dashboard

export default router;
