/// <reference types="cookie-parser" />
import { Request } from "express";
import { User } from "./db/schema";
export interface AuthenticatedRequest extends Request {
    user: User;
    sessionToken: string;
}
