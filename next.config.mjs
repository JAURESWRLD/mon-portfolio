/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '/**', // Autorise tous les dossiers/fichiers de ce domaine
      },
      {
        protocol: 'https',
        hostname: 'oc-static.imgix.net',
        pathname: '/**', // Très important pour les images OpenClassrooms
      },
    ],
  },
};

export default nextConfig;
