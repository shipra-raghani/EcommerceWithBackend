import express from "express";
import db from "./config/db.js";
import "dotenv/config";
import cors from "cors";
import productRoutes from "./routes/productRoute.js";
import authRoutes from "./routes/authRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import contact from "./routes/contact.js";
import cookieParser from "cookie-parser";
import categoryRoutes from "./routes/categoryRoutes.js";

const app = express();
const port = 3001;
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());
await db();

app.use("/api/products", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/contact", contact);
app.use("/api/admin/categories", categoryRoutes);
app.listen(port, () => {
  console.log(`Ecommerce listening on port ${port}`);
});
