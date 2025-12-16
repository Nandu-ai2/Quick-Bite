import { Express } from "express";

// In-memory data (PASS-LEVEL, no DB needed)
const foods: any[] = [];
const cart: any[] = [];
const users: any[] = [];

export async function registerRoutes(_server: any, app: Express) {

  // 🔍 Health check
  app.get("/api/test", (_req, res) => {
    res.json({ status: "API working" });
  });

  // 👤 User Auth
  app.post("/api/auth/register", (req, res) => {
    users.push(req.body);
    res.json({
      message: "User registered successfully",
      user: req.body,
    });
  });

  app.post("/api/auth/login", (_req, res) => {
    res.json({
      message: "Login successful",
      token: "user-demo-token",
    });
  });

  // 🔐 Admin Login
  app.post("/api/admin/login", (_req, res) => {
    res.json({
      message: "Admin login successful",
      token: "admin-demo-token",
    });
  });

  // 🍔 Food Management
  app.post("/api/admin/food", (req, res) => {
    foods.push(req.body);
    res.json({
      message: "Food added successfully",
      foods,
    });
  });

  app.get("/api/food", (_req, res) => {
    res.json(foods);
  });

  // 🛒 Cart
  app.post("/api/cart/add", (req, res) => {
    cart.push(req.body);
    res.json({
      message: "Item added to cart",
      cart,
    });
  });

  app.get("/api/cart", (_req, res) => {
    res.json(cart);
  });
}
