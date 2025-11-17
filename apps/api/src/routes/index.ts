import { Router } from "express";
import authRoutes from "./authRoutes";
import catalogRoutes from "./catalogRoutes";
import cartRoutes from "./cartRoutes";
import orderRoutes from "./orderRoutes";
import marketingRoutes from "./marketingRoutes";
import settingsRoutes from "./settingsRoutes";
import checkoutRoutes from "./checkoutRoutes";
import pageRoutes from "./pageRoutes";
import themeRoutes from "./themeRoutes";
import mediaRoutes from "./mediaRoutes";

const router = Router();

router.use("/auth", authRoutes);
router.use("/catalog", catalogRoutes);
router.use("/cart", cartRoutes);
router.use("/orders", orderRoutes);
router.use("/marketing", marketingRoutes);
router.use("/settings", settingsRoutes);
router.use("/checkout", checkoutRoutes);
router.use("/pages", pageRoutes);
router.use("/themes", themeRoutes);
router.use("/media", mediaRoutes);

export default router;

