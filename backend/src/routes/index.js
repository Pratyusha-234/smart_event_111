import { Router } from "express";
import authRoutes from "./auth.routes.js";
import userRoutes from "./users.routes.js";
import eventRoutes from "./events.routes.js";
import taskRoutes from "./tasks.routes.js";
import vendorRoutes from "./vendors.routes.js";
import guestRoutes from "./guests.routes.js";
import budgetRoutes from "./budgets.routes.js";
import notificationRoutes from "./notifications.routes.js";
import expenseRoutes from "./expenses.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/events", eventRoutes);
router.use("/tasks", taskRoutes);
router.use("/vendors", vendorRoutes);
router.use("/guests", guestRoutes);
router.use("/budgets", budgetRoutes);
router.use("/notifications", notificationRoutes);
router.use("/expenses", expenseRoutes);

export default router;
