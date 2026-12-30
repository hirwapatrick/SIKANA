import { isSupportedImageAsset } from './image-validation.ts';

const checks = [
  [
    'accepts JPEG from MIME type',
    isSupportedImageAsset({ uri: 'content://photo/1', mimeType: 'image/jpeg' }),
    true,
  ],
  [
    'accepts WebP from filename when MIME is unavailable',
    isSupportedImageAsset({ uri: 'content://photo/1', fileName: 'scan.WEBP' }),
    true,
  ],
  [
    'falls back to the URI extension when the filename has none',
    isSupportedImageAsset({
      uri: 'file:///docs/scan.jpeg',
      fileName: 'scan',
    }),
    true,
  ],
  [
    'rejects unsupported image MIME types',
    isSupportedImageAsset({
      uri: 'content://photo/1',
      fileName: 'scan.jpg',
      mimeType: 'image/heic',
    }),
    false,
  ],
  [
    'rejects unsupported file extensions',
    isSupportedImageAsset({ uri: 'file:///docs/scan.gif' }),
    false,
  ],
  [
    'rejects assets without verifiable image type',
    isSupportedImageAsset({ uri: 'content://photo/1' }),
    false,
  ],
];

for (const [description, actual, expected] of checks) {
  if (actual !== expected) {
    throw new Error(`Failed: ${description}`);
  }
}

console.log(`Passed ${checks.length} image validation checks.`);
