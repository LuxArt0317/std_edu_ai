// Keep each private storage request below the bucket's per-object limit.
export const moodleSingleObjectLimit = 25_000_000;
const partSize = 10_000_000;
export const moodleAssetLimit = 150_000_000;

export function moodleAssetParts(storagePath, byteSize) {
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}\/[0-9a-f]{64}$/u.test(storagePath) ||
      !Number.isSafeInteger(byteSize) || byteSize < 1 || byteSize > moodleAssetLimit) {
    throw Error('Invalid Moodle file metadata.');
  }
  if (byteSize <= moodleSingleObjectLimit) return [{ path: storagePath, offset: 0, size: byteSize }];
  return Array.from({ length: Math.ceil(byteSize / partSize) }, (_, index) => ({
    path: storagePath + '/part-' + index,
    offset: index * partSize,
    size: Math.min(partSize, byteSize - index * partSize),
  }));
}

export async function assembleMoodleAsset(storagePath, byteSize, download) {
  const chunks = [];
  for (const part of moodleAssetParts(storagePath, byteSize)) {
    const blob = await download(part.path);
    if (!(blob instanceof Blob) || blob.size !== part.size) throw Error('Incomplete Moodle file.');
    chunks.push(blob);
  }
  const file = new Blob(chunks, { type: 'application/octet-stream' });
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()));
  const hash = Array.from(digest, byte => byte.toString(16).padStart(2, '0')).join('');
  if (hash !== storagePath.split('/')[1]) throw Error('Moodle file integrity check failed.');
  return file;
}
