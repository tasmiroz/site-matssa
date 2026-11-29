/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Impede que o site seja aberto dentro de outro site (clickjacking)
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Content-Security-Policy', value: "frame-ancestors 'none'" },
          // Impede o navegador de "adivinhar" o tipo dos arquivos
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Não envia o endereço completo da página para outros sites
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Bloqueia câmera, microfone e localização, que o site não usa
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Força HTTPS por 2 anos
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ]
  },
};

export default nextConfig;
