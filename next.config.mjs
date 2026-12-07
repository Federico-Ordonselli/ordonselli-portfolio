const nextConfig = {
  agentRules: false,
  poweredByHeader: false,
  // L'app Compagnia è stata rinominata Famulus (7 dicembre 2026): i vecchi indirizzi portano ai nuovi.
  async redirects() {
    return [
      { source: '/projects/compagnia', destination: '/projects/famulus', permanent: true },
      { source: '/en/projects/compagnia', destination: '/en/projects/famulus', permanent: true },
    ];
  },
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  },
};
export default nextConfig;
