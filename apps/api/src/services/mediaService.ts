import { db } from "../db";
import { mediaLibrary, InsertMedia, Media } from "../db/schema";
import { eq, desc } from "drizzle-orm";
import * as fs from "fs/promises";
import * as path from "path";
import { randomBytes } from "crypto";

const UPLOAD_DIR = path.join(process.cwd(), "uploads");

// Ensure upload directory exists
async function ensureUploadDir() {
  try {
    await fs.access(UPLOAD_DIR);
  } catch {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  }
}

export async function getAllMedia(): Promise<Media[]> {
  return await db.select().from(mediaLibrary).orderBy(desc(mediaLibrary.createdAt));
}

export async function getMediaById(id: number): Promise<Media | undefined> {
  const results = await db.select().from(mediaLibrary).where(eq(mediaLibrary.id, id)).limit(1);
  return results[0];
}

export async function uploadMedia(
  file: Buffer,
  originalName: string,
  mimeType: string,
  userId?: number
): Promise<Media> {
  await ensureUploadDir();

  // Generate unique filename
  const ext = path.extname(originalName);
  const filename = `${randomBytes(16).toString("hex")}${ext}`;
  const filePath = path.join(UPLOAD_DIR, filename);

  // Save file
  await fs.writeFile(filePath, file);

  // Get file size
  const stats = await fs.stat(filePath);

  // Get image dimensions if it's an image
  let width: number | undefined;
  let height: number | undefined;

  if (mimeType.startsWith("image/")) {
    // TODO: Use sharp or similar library to get dimensions
    // For now, leave undefined
  }

  // Create database record
  const mediaData: InsertMedia = {
    filename,
    originalName,
    url: `/uploads/${filename}`,
    mimeType,
    fileSize: stats.size,
    width,
    height,
    uploadedBy: userId,
  };

  const result = await db.insert(mediaLibrary).values(mediaData);
  const insertId = Number(result[0].insertId);
  const media = await getMediaById(insertId);
  
  if (!media) {
    throw new Error("Failed to upload media");
  }

  return media;
}

export async function deleteMedia(id: number): Promise<void> {
  const media = await getMediaById(id);
  if (!media) {
    throw new Error("Media not found");
  }

  // Delete file from filesystem
  const filePath = path.join(UPLOAD_DIR, media.filename);
  try {
    await fs.unlink(filePath);
  } catch (error) {
    console.error("Failed to delete file:", error);
    // Continue anyway to remove from database
  }

  // Delete from database
  await db.delete(mediaLibrary).where(eq(mediaLibrary.id, id));
}
