import { db } from "../db";
import { themeSettings, InsertThemeSetting, ThemeSetting } from "../db/schema";
import { eq } from "drizzle-orm";

export async function getAllThemes(): Promise<ThemeSetting[]> {
  return await db.select().from(themeSettings).orderBy(themeSettings.name);
}

export async function getActiveTheme(): Promise<ThemeSetting | undefined> {
  const results = await db.select().from(themeSettings).where(eq(themeSettings.isActive, 1)).limit(1);
  return results[0];
}

export async function getThemeById(id: number): Promise<ThemeSetting | undefined> {
  const results = await db.select().from(themeSettings).where(eq(themeSettings.id, id)).limit(1);
  return results[0];
}

export async function createTheme(data: InsertThemeSetting): Promise<ThemeSetting> {
  const result = await db.insert(themeSettings).values(data);
  const insertId = Number(result[0].insertId);
  const theme = await getThemeById(insertId);
  if (!theme) {
    throw new Error("Failed to create theme");
  }
  return theme;
}

export async function updateTheme(id: number, data: Partial<InsertThemeSetting>): Promise<ThemeSetting> {
  await db.update(themeSettings).set(data).where(eq(themeSettings.id, id));
  const theme = await getThemeById(id);
  if (!theme) {
    throw new Error("Theme not found");
  }
  return theme;
}

export async function deleteTheme(id: number): Promise<void> {
  const theme = await getThemeById(id);
  if (theme?.isActive) {
    throw new Error("Cannot delete active theme");
  }
  await db.delete(themeSettings).where(eq(themeSettings.id, id));
}

export async function activateTheme(id: number): Promise<ThemeSetting> {
  // Deactivate all themes
  await db.update(themeSettings).set({ isActive: 0 });
  
  // Activate the selected theme
  await db.update(themeSettings).set({ isActive: 1 }).where(eq(themeSettings.id, id));
  
  const theme = await getThemeById(id);
  if (!theme) {
    throw new Error("Theme not found");
  }
  return theme;
}
