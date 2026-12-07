const height = 640;
const glyphs = '00101101ABCDEF{}[]<>/+=:*#';

function randomFrom(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function streams(width: number) {
  const random = randomFrom(77);
  const spacing = 15;

  return Array.from({ length: Math.ceil(width / spacing) }, (_, index) => {
    const size = 10 + Math.floor(random() * 6);
    const count = 14 + Math.floor(random() * 24);
    const stride = size + 4;
    const strip = document.createElement('canvas');
    strip.width = size + 3;
    strip.height = count * stride;
    const pen = strip.getContext('2d')!;
    const position = index * spacing / width;
    const intensity = (0.45 + 0.55 * position ** 1.5) * (0.36 + random() * 0.64);

    pen.font = `500 ${size}px monospace`;
    pen.textBaseline = 'top';
    for (let row = 0; row < count; row++) {
      const head = row === count - 1;
      pen.globalAlpha = head ? intensity * 0.9 : intensity * (row / count) ** 1.7 * 0.65;
      pen.fillStyle = head ? '#ff5266' : '#ff2943';
      pen.fillText(glyphs[Math.floor(random() * glyphs.length)], 1, row * stride + 1);
    }
    return {
      strip,
      x: index * spacing + random() * 4,
      offset: random() * (height + strip.height + 80),
      speed: 20 + random() * 57,
    };
  });
}

export function createMatrixScene(pen: CanvasRenderingContext2D, pixelWidth: number, pixelHeight: number) {
  const scale = pixelHeight / height;
  const width = pixelWidth / scale;
  const code = streams(width);
  return (seconds: number, ambient = false) => {
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.globalAlpha = 1;
    pen.fillStyle = '#000';
    pen.fillRect(0, 0, width, height);

    for (const { strip, x, offset, speed } of code) {
      const distance = height + strip.height + 80;
      const top = (offset + (ambient ? 0.12 : seconds) * speed) % distance - strip.height - 30;
      if (ambient) pen.globalAlpha = 0.81 + Math.sin(seconds * 0.8 + x * 0.037) * 0.19;
      pen.drawImage(strip, x, top);
    }
  };
}
