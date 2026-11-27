/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Chưa dùng next/image → tắt bộ tối ưu ảnh (giảm bề mặt tấn công). Bật lại khi dùng ảnh sản phẩm thật.
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};
export default nextConfig;
