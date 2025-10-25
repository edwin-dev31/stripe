import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getProducts = async (req, res) => {
  try {

    const filePath = path.join(__dirname, "../db/products.json");
    const data = await readFile(filePath, "utf-8");

    const products = JSON.parse(data);

    setTimeout(() => {
      res.json(products);
    }, 1000);

  } catch (error) {
    console.error("Error loading products:", error);
    res.status(500).json({ error: "Failed to load products" });
  }
};
