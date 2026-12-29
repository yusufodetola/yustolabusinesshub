const headers = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
];
export default {
  headers: async () => [{ source: '/:path*', headers }],
  redirects: async () => [{ source: '/contact', destination: '/#enquiry', permanent: false }],
};
