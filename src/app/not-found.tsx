import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-20 text-center">
      <h1 className="text-6xl font-bold text-accent mb-4">404</h1>
      <p className="text-xl text-text-secondary mb-8">
        页面未找到
      </p>
      <Link
        href="/"
        className="inline-flex items-center px-4 py-2 rounded-button bg-accent text-white hover:bg-accent-hover transition-colors"
      >
        返回首页
      </Link>
    </div>
  );
}
