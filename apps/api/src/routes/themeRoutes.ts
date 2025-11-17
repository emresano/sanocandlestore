import { Router } from "express";
import { requireAdmin } from "../middleware/auth";
import * as themeService from "../services/themeService";

const router = Router();

// Get all themes (admin only)
router.get("/", requireAdmin, async (req, res, next) => {
  try {
    const themes = await themeService.getAllThemes();
    res.json(themes);
  } catch (error) {
    next(error);
  }
});

// Get active theme (public)
router.get("/active", async (req, res, next) => {
  try {
    const theme = await themeService.getActiveTheme();
    res.json(theme || null);
  } catch (error) {
    next(error);
  }
});

// Get theme by ID (admin only)
router.get("/:id", requireAdmin, async (req, res, next) => {
  try {
    const theme = await themeService.getThemeById(parseInt(req.params.id));
    if (!theme) {
      return res.status(404).json({ error: "Theme not found" });
    }
    res.json(theme);
  } catch (error) {
    next(error);
  }
});

// Create theme (admin only)
router.post("/", requireAdmin, async (req, res, next) => {
  try {
    const theme = await themeService.createTheme(req.body);
    res.status(201).json(theme);
  } catch (error) {
    next(error);
  }
});

// Update theme (admin only)
router.put("/:id", requireAdmin, async (req, res, next) => {
  try {
    const theme = await themeService.updateTheme(parseInt(req.params.id), req.body);
    res.json(theme);
  } catch (error) {
    next(error);
  }
});

// Delete theme (admin only)
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    await themeService.deleteTheme(parseInt(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Activate theme (admin only)
router.post("/:id/activate", requireAdmin, async (req, res, next) => {
  try {
    const theme = await themeService.activateTheme(parseInt(req.params.id));
    res.json(theme);
  } catch (error) {
    next(error);
  }
});

export default router;
