import { Request, Response } from "express";
import { getSalesByStore, getTopProducts } from "../services/salesService";

export const getSalesOverview = async (req: Request, res: Response) => {
  try {
    const data = await getSalesByStore();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

export const getTopProductsController = async (req: Request, res: Response) => {
  try {
    const data = await getTopProducts();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};
