/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return [
      {
        source: "/portofoliu",
        destination: "/mobilier-personalizat",
        permanent: true,
      },
      {
        source: "/proiecte-mari",
        destination: "/mobilier-personalizat",
        permanent: true,
      },
    ]
  },
}

export default nextConfig
