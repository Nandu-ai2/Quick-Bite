import express, { type Express } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import type { Server } from "http";

const router = express.Router();
const JWT_SECRET = "quickbite_secret";

// In-memory users (OK for demo)
const users: any[] = [
  {
    id: 1,
    name: "Admin",
    email: "admin@quickbite.com",
    passwordHash: bcrypt.hashSync("Admin@123", 10),
    role: "admin",
  },
];

// SIGNUP
router.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const exists = users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hash = await bcrypt.hash(password, 10);

  users.push({
    id: users.length + 1,
    name,
    email,
    passwordHash: hash,
    role: "user",
  });

  res.json({ message: "Signup successful" });
});

// LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: "1d" }
  );

  res.json({
    token,
    role: user.role,
    name: user.name,
  });
});

export default router;

export async function registerRoutes(_server: Server, app: Express) {
  // Mount API routes under /api
  app.use("/api", router);
}
