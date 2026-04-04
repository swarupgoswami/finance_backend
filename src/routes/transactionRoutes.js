import express from "express";
import {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getCategoryBreakdown,
} from "../controllers/transactionController.js";

import { protect, authorizeRoles } from "../middleware/authMidleware.js";

const router = express.Router();

// Create transaction (admin or analyst)
router.post(
  "/",
  protect,
  authorizeRoles("admin", "analyst"),
  createTransaction
);

// Get all transaction with filters i.e (admin or analyst)
router.get("/", protect, getTransactions);
// updates the transaction by the same user 
router.put(
  "/:id",
  protect,
  authorizeRoles("admin", "analyst"),
  updateTransaction
);

// delete transaction which can be only done by the admin 
router.delete(
  "/:id",
  protect,
  authorizeRoles("admin"),
  deleteTransaction
);
// get transaction summmary 
router.get("/summary", protect, getSummary);

// gets the category breakdown on what how much is spent
router.get("/category", protect, getCategoryBreakdown);

export default router;