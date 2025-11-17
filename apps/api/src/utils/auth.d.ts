export declare function hashPassword(password: string): Promise<any>;
export declare function verifyPassword(password: string, hash: string): Promise<any>;
export declare function generateSessionToken(): string;
export declare function hashToken(token: string): string;
