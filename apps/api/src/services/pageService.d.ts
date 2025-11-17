import { InsertSitePage, SitePage } from "../db/schema";
export declare function getAllPages(): Promise<SitePage[]>;
export declare function getPageBySlug(slug: string): Promise<SitePage | undefined>;
export declare function getPageById(id: number): Promise<SitePage | undefined>;
export declare function createPage(data: InsertSitePage): Promise<SitePage>;
export declare function updatePage(id: number, data: Partial<InsertSitePage>): Promise<SitePage>;
export declare function deletePage(id: number): Promise<void>;
export declare function togglePageActive(id: number): Promise<SitePage>;
