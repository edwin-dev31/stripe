import express from 'express'
import indexRoutes from "./routes/index.js";
import cors from 'cors';
import dotenv from "dotenv";
import { handleWebhook } from './controllers/payment.controller.js';

const app = express()
dotenv.config();

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

const PORT = process.env.PORT || 4000;

// Este endpoint debe ir ANTES de express.json(), ya que Stripe necesita el body en formato raw
app.post('/api/webhook', express.raw({type: 'application/json'}), handleWebhook);

app.use(express.json())

app.use('/api',indexRoutes);

app.listen(PORT)
console.log("Listen in port: " + PORT)