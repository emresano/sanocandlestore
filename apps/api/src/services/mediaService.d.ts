/// <reference types="node" />
/// <reference types="node" />
import { Media } from "../db/schema";
export declare function getAllMedia(): Promise<Media[]>;
export declare function getMediaById(id: number): Promise<Media | undefined>;
export declare function uploadMedia(file: Buffer, originalName: string, mimeType: string, userId?: number): Promise<Media>;
export declare function deleteMedia(id: number): Promise<void>;
