import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Sticker {
    id: string;
    name: string;
    emoji?: string;
    category: string;
    image?: ExternalBlob;
}
export interface PlannerEntry {
    title: string;
    subject: string;
    date: string;
    completed: boolean;
    notes: string;
}
export interface CustomizationSettings {
    plannerName: string;
    fontStyle: string;
    backgroundTheme: string;
    colorScheme: string;
}
export interface UserProfile {
    name: string;
}
export interface StickerPlacement {
    stickerId: string;
    date: string;
    position: [bigint, bigint];
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addSticker(id: string, name: string, emoji: string | null, image: ExternalBlob | null, category: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createPlannerEntry(date: string, subject: string, title: string, notes: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCustomizationSettings(): Promise<CustomizationSettings | null>;
    getPlannerEntries(): Promise<Array<PlannerEntry>>;
    getStickerPlacements(date: string): Promise<Array<StickerPlacement>>;
    getStickers(): Promise<Array<Sticker>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    placeSticker(date: string, stickerId: string, position: [bigint, bigint]): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateCustomizationSettings(plannerName: string, backgroundTheme: string, colorScheme: string, fontStyle: string): Promise<void>;
    updatePlannerEntry(date: string, title: string, subject: string, notes: string, completed: boolean): Promise<void>;
}
