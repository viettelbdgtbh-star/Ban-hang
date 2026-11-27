import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container py-20 text-center">
      <p className="font-mono text-sm font-bold text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-bold">Không tìm thấy trang</h1>
      <p className="mt-2 text-ink-muted">Trang có thể đã được chuyển hoặc không tồn tại.</p>
      <div className="mt-6 flex justify-center gap-2">
        <Link href="/" className="inline-flex min-h-11 items-center rounded-md bg-brand-600 px-5 text-sm font-semibold text-white">Về trang chủ</Link>
        <Link href="/san-pham" className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-5 text-sm font-semibold">Xem sản phẩm</Link>
      </div>
    </div>
  );
}
