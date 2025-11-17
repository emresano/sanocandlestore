import { InsertThemeSetting, ThemeSetting } from "../db/schema";
export declare function getAllThemes(): Promise<ThemeSetting[]>;
export declare function getActiveTheme(): Promise<ThemeSetting | undefined>;
export declare function getThemeById(id: number): Promise<ThemeSetting | undefined>;
export declare function createTheme(data: InsertThemeSetting): Promise<ThemeSetting>;
export declare function updateTheme(id: number, data: Partial<InsertThemeSetting>): Promise<ThemeSetting>;
export declare function deleteTheme(id: number): Promise<void>;
export declare function activateTheme(id: number): Promise<ThemeSetting>;
