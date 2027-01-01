/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    const apiUrl = process.env.API_PROXY_URL || process.env.NEXT_PUBLIC_API_URL;
    if (apiUrl && /^https?:\/\//.test(apiUrl)) {
      const base = apiUrl.replace(/\/$/, '');
      return [{ source: '/api/:path*', destination: `${base}/api/:path*` }];
    }
    // Local development mirror of the old Vite `/api` proxy.
    if (process.env.NODE_ENV !== 'production') {
      return [{ source: '/api/:path*', destination: 'http://localhost:8000/api/:path*' }];
    }
    // In production on Vercel, vercel.json rewrites `/api/(.*)` to the backend service.
    return [];
  },
};

export default nextConfig;
