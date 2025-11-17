export declare function getSiteSettings(): Promise<{
    contactEmail: string;
    instagramUrl: string;
    facebookUrl: string;
    notificationEmail: string;
    id: any;
} | {
    id: number;
    updatedAt: Date;
    contactEmail: string;
    instagramUrl: string;
    facebookUrl: string;
    notificationEmail: string;
}>;
export type UpdateSiteSettingsInput = {
    contactEmail?: string;
    instagramUrl?: string | null;
    facebookUrl?: string | null;
    notificationEmail?: string;
};
export declare function upsertSiteSettings(payload: UpdateSiteSettingsInput): Promise<{
    id: number;
    updatedAt: Date;
    contactEmail: string;
    instagramUrl: string;
    facebookUrl: string;
    notificationEmail: string;
}>;
