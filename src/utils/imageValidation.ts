export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export const MAX_IMAGE_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const SAFE_IMAGE_DATA_URL_REGEX =
  /^data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/;

export function isValidImageDataUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  if (value.length > 7_500_000) return false;
  return SAFE_IMAGE_DATA_URL_REGEX.test(value);
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return 'Please select a JPEG, PNG, WebP, or GIF image.';
  }
  if (file.size <= 0 || file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
    return 'Image must be smaller than 5 MB.';
  }
  return null;
}
