/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // Permite gerar o build mesmo com erros de TypeScript
    ignoreBuildErrors: true,
  },
  eslint: {
    // Permite gerar o build mesmo com erros de ESLint
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      // Adicione outros domínios aqui se precisar no futuro, ex: 'img.youtube.com'
    ],
  },
}

module.exports = nextConfig