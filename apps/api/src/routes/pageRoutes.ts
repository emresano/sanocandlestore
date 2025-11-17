import { Router } from "express";
import { requireAdmin } from "../middleware/auth";
import * as pageService from "../services/pageService";

const router = Router();

// Get all pages (public)
router.get("/", async (req, res, next) => {
  try {
    const pages = await pageService.getAllPages();
    res.json(pages);
  } catch (error) {
    next(error);
  }
});

// Get page by slug (public)
router.get("/slug/:slug", async (req, res, next) => {
  try {
    const page = await pageService.getPageBySlug(req.params.slug);
    if (!page) {
      return res.status(404).json({ error: "Page not found" });
    }
    res.json(page);
  } catch (error) {
    next(error);
  }
});

// Get page by ID (admin only)
router.get("/:id", requireAdmin, async (req, res, next) => {
  try {
    const page = await pageService.getPageById(parseInt(req.params.id));
    if (!page) {
      return res.status(404).json({ error: "Page not found" });
    }
    res.json(page);
  } catch (error) {
    next(error);
  }
});

// Create page (admin only)
router.post("/", requireAdmin, async (req, res, next) => {
  try {
    const page = await pageService.createPage(req.body);
    res.status(201).json(page);
  } catch (error) {
    next(error);
  }
});

// Update page (admin only)
router.put("/:id", requireAdmin, async (req, res, next) => {
  try {
    const page = await pageService.updatePage(parseInt(req.params.id), req.body);
    res.json(page);
  } catch (error) {
    next(error);
  }
});

// Delete page (admin only)
router.delete("/:id", requireAdmin, async (req, res, next) => {
  try {
    await pageService.deletePage(parseInt(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

// Toggle page active status (admin only)
router.post("/:id/toggle", requireAdmin, async (req, res, next) => {
  try {
    const page = await pageService.togglePageActive(parseInt(req.params.id));
    res.json(page);
  } catch (error) {
    next(error);
  }
});

export default router;
