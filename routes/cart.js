import { Router } from "express";
import { addToCart, deleteAll, deleteItem, getAll, getCartCount } from "../controllers/cartControllers.js";
import { requireAuth } from "../middleware/requireAuth.js";

export const cartRouter = Router();

cartRouter.post('/add', requireAuth, addToCart)
cartRouter.get('/cart-count', requireAuth, getCartCount)
cartRouter.get('/', requireAuth, getAll)
cartRouter.delete('/all', requireAuth, deleteAll)
cartRouter.delete('/:itemId', requireAuth, deleteItem)