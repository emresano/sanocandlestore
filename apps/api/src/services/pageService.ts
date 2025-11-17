import { db } from "../db";
import { sitePages, InsertSitePage, SitePage } from "../db/schema";
import { eq } from "drizzle-orm";

export async function getAllPages(): Promise<SitePage[]> {
  return await db.select().from(sitePages).orderBy(sitePages.slug);
}

export async function getPageBySlug(slug: string): Promise<SitePage | undefined> {
  const results = await db.select().from(sitePages).where(eq(sitePages.slug, slug)).limit(1);
  return results[0];
}

export async function getPageById(id: number): Promise<SitePage | undefined> {
  const results = await db.select().from(sitePages).where(eq(sitePages.id, id)).limit(1);
  return results[0];
}

export async function createPage(data: InsertSitePage): Promise<SitePage> {
  const result = await db.insert(sitePages).values(data);
  const insertId = Number(result[0].insertId);
  const page = await getPageById(insertId);
  if (!page) {
    throw new Error("Failed to create page");
  }
  return page;
}

export async function updatePage(id: number, data: Partial<InsertSitePage>): Promise<SitePage> {
  await db.update(sitePages).set(data).where(eq(sitePages.id, id));
  const page = await getPageById(id);
  if (!page) {
    throw new Error("Page not found");
  }
  return page;
}

export async function deletePage(id: number): Promise<void> {
  // Check if it's a system page
  const page = await getPageById(id);
  if (page?.isSystem) {
    throw new Error("Cannot delete system page");
  }
  await db.delete(sitePages).where(eq(sitePages.id, id));
}

export async function togglePageActive(id: number): Promise<SitePage> {
  const page = await getPageById(id);
  if (!page) {
    throw new Error("Page not found");
  }
  const newStatus = page.isActive ? 0 : 1;
  return await updatePage(id, { isActive: newStatus });
}
