/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Ini kuncinya, bro. Artinya "semua domain"
      },
      {
        protocol: 'http',
        hostname: '**', // Tambahin ini juga kalau ada gambar yang belum https
      },
    ],
  },
};

export default nextConfig;