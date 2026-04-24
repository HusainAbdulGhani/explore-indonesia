export function shimmer(width: number, height: number) {
  return `
    <svg width="${width}" height="${height}" version="1.1" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g">
          <stop stop-color="#eceff1" offset="20%" />
          <stop stop-color="#dfe4e8" offset="50%" />
          <stop stop-color="#eceff1" offset="70%" />
        </linearGradient>
      </defs>
      <rect width="${width}" height="${height}" fill="#eceff1" />
      <rect id="r" width="${width}" height="${height}" fill="url(#g)" />
      <animate xlink:href="#r" attributeName="x" from="-${width}" to="${width}" dur="1s" repeatCount="indefinite" />
    </svg>
  `;
}

export function toBase64(value: string) {
  return Buffer.from(value).toString("base64");
}
