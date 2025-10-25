import { Router } from "express";
import paymentRoutes from "./payment.routes.js";
import productRoutes from "./product.routes.js";

const router = Router();

router.use("/payment", paymentRoutes);
router.use("/products", productRoutes);

export default router;
