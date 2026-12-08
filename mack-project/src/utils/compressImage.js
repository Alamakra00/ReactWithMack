// Mockapi не принимает запросы больше ~90 КБ, а фото с телефона весит мегабайты.
// Поэтому перед отправкой уменьшаем фото через <canvas> и превращаем его
// в строку (data URL), которую можно сохранить в JSON как обычный текст.

const MAX_CHARS = 70_000; // запас под title и text
const START_SIZE = 1024; // максимальная сторона в пикселях на старте

export async function compressImage(file) {
  let bitmap;
  try {
    // Браузер раскодирует файл в картинку (и сам учтёт поворот с телефона)
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('Не получилось открыть фото. Попробуй JPG или PNG');
  }

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  let size = START_SIZE;
  let quality = 0.8;

  // Пробуем сжать, каждый раз чуть сильнее, пока не влезем в лимит
  for (let attempt = 0; attempt < 15; attempt++) {
    const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);

    // Белый фон, чтобы прозрачные PNG не стали чёрными в JPEG
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL('image/jpeg', quality);
    if (dataUrl.length <= MAX_CHARS) {
      bitmap.close();
      return dataUrl;
    }

    // Сначала снижаем качество, потом уменьшаем размер
    if (quality > 0.5) {
      quality -= 0.1;
    } else {
      size = Math.round(size * 0.8);
    }
  }

  bitmap.close();
  throw new Error('Фото слишком большое, попробуй другое');
}
