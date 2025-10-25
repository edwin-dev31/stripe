import { Router } from "express";
import { createSession } from "../controllers/payment.controller.js";

const router = Router();

router.post("/create-checkout-session", createSession);

export default router;