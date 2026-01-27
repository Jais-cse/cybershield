import express from "express";
import {
  requestAccess,
  decideAccess,
} from "../controllers/accesscontroller.js";
import { authenticate } from "../middlewares/authmiddleware.js";
import { authorize } from "../middlewares/rolemiddleware.js";

const router = express.Router();

/**
 * Police requests access       
 */
router.post(
  "/request",
  authenticate,
  authorize("Police"),
  requestAccess
);

/**
 * Citizen approves access
 */
router.patch(
  "/requests/:id/approve",
  authenticate,
  authorize("Citizen"),
  decideAccess
);

/**
 * Citizen denies access
 */
router.patch(
  "/requests/:id/deny",
  authenticate,
  authorize("Citizen"),
  decideAccess
);

export default router;
