/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features / Habilitar recursos experimentais
  experimental: {
    appDir: true,
  },
  
  // Environment variables / Variáveis de ambiente
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    NEXT_PUBLIC_APP_NAME: 'StepEasy',
    NEXT_PUBLIC_APP_VERSION: '1.0.0',
  },
  
  // Image optimization / Otimização de imagens
  images: {
    domains: ['localhost', '127.0.0.1'],
    unoptimized: true, // For development / Para desenvolvimento
  },
  
  // Webpack configuration / Configuração do Webpack
  webpack: (config, { dev, isServer }) => {
    // Add custom webpack configurations if needed / Adicionar configurações customizadas do webpack se necessário
    return config;
  },
  
  // Output configuration / Configuração de saída
  output: 'standalone',
  
  // Trailing slash configuration / Configuração de barra final
  trailingSlash: false,
  
  // Redirects / Redirecionamentos
  async redirects() {
    return [
      {
        source: '/',
        destination: '/catalog',
        permanent: false,
      },
    ];
  },
  
  // Headers for security / Cabeçalhos para segurança
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
