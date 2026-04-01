import { Router } from "express";
import { getCurrentUser } from "../controllers/meControllers.js";

export const meRouter = Router();

meRouter.get('/', getCurrentUser)