export function compressAvatarFile(file) {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        const size = 200;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const minSide = Math.min(img.width || size, img.height || size);
          const sx = Math.max(0, ((img.width || size) - minSide) / 2);
          const sy = Math.max(0, ((img.height || size) - minSide) / 2);
          ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
          URL.revokeObjectURL(objectUrl);
          if (dataUrl && dataUrl.startsWith('data:image')) {
            resolve(dataUrl);
            return;
          }
        }
      } catch {
        // Fallback to FileReader below
      }
      URL.revokeObjectURL(objectUrl);
      fallbackReader(file, resolve);
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      fallbackReader(file, resolve);
    };

    img.src = objectUrl;
  });
}

function fallbackReader(file, resolve) {
  const reader = new FileReader();
  reader.onload = () => {
    resolve(typeof reader.result === 'string' ? reader.result : '');
  };
  reader.onerror = () => resolve('');
  reader.readAsDataURL(file);
}
