import express from "express";
import { protect, authorizeRoles } from "../middleware/authMidleware.js";

const router = express.Router();

// 🔒 Only logged-in users
router.get("/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user,
  });
});

// 🔒 Only admin
router.get(
  "/admin",
  protect,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({ message: "Admin access granted" });
  }
);

// 🔒 Admin + Analyst
router.get(
  "/analyst",
  protect,
  authorizeRoles("admin", "analyst"),
  (req, res) => {
    res.json({ message: "Analyst access granted" });
  }
);

export default router;