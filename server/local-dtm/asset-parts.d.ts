export const moodleSingleObjectLimit: number;
export const moodleAssetLimit: number;
export function moodleAssetParts(storagePath: string, byteSize: number): { path: string; offset: number; size: number }[];
export function assembleMoodleAsset(storagePath: string, byteSize: number, download: (path: string) => Promise<Blob>): Promise<Blob>;
