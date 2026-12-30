const supportedImageMimeTypes = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
]);

const supportedImageExtensions = new Set(['jpg', 'jpeg', 'png', 'webp']);

export type ImageFileInfo = {
  uri: string;
  fileName?: string | null;
  mimeType?: string | null;
};

export function isSupportedImageAsset({
  uri,
  fileName,
  mimeType,
}: ImageFileInfo) {
  const normalizedMimeType = mimeType?.split(';', 1)[0]?.trim().toLowerCase();
  if (normalizedMimeType) {
    return supportedImageMimeTypes.has(normalizedMimeType);
  }

  const fileNameExtension = getExtension(fileName);
  if (fileNameExtension) {
    return supportedImageExtensions.has(fileNameExtension);
  }

  const uriExtension = getExtension(uri);
  return uriExtension ? supportedImageExtensions.has(uriExtension) : false;
}

function getExtension(path?: string | null) {
  if (!path) {
    return '';
  }

  const normalizedPath = path.split(/[?#]/, 1)[0]?.replace(/\\/g, '/') ?? '';
  const fileName = normalizedPath.slice(normalizedPath.lastIndexOf('/') + 1);
  const extensionStart = fileName.lastIndexOf('.');
  return extensionStart > 0
    ? fileName.slice(extensionStart + 1).toLowerCase()
    : '';
}
