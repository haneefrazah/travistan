const DEFAULT_MAX_DIM = 900;
const DEFAULT_QUALITY = 0.82;

export function isImageFile(file) {
  return !!file && file.type.startsWith('image/');
}

export async function fileToResizedDataUrl(file, { maxDim = DEFAULT_MAX_DIM, quality = DEFAULT_QUALITY } = {}) {
  if (!isImageFile(file)) throw new Error('Not an image file');

  let bitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    bitmap = null;
  }

  if (bitmap) {
    const scale = Math.min(1, maxDim / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    return canvas.toDataURL('image/jpeg', quality);
  }

  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.readAsDataURL(file);
  });
}

export async function filesToDataUrls(files, options) {
  const results = [];
  for (const file of files) {
    try {
      const dataUrl = await fileToResizedDataUrl(file, options);
      results.push({ file, dataUrl });
    } catch {
      // skip unreadable / non-image files
    }
  }
  return results;
}

export function estimateDataUrlBytes(dataUrl) {
  const base64 = dataUrl.split(',')[1] || '';
  return Math.round((base64.length * 3) / 4);
}
