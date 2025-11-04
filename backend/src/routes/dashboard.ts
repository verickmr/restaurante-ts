import { Router } from "express";
import { getSalesOverview, getTopProductsController } from "../controllers/dashboardController";

const router = Router();

router.get("/sales/overview", getSalesOverview);
router.get("/products/top", getTopProductsController);

export default router;
