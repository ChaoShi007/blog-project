export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-xl border-b border-border z-50">
      <div className="max-w-6xl mx-auto px-4 h-full flex items-center justify-between">
        <a href="/" className="text-xl font-bold text-text-primary">
          ⚡ MyTechBlog
        </a>
        <div className="flex items-center gap-6">
          <a href="/" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            首页
          </a>
          <a href="/tags" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            标签
          </a>
          <a href="/search" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            搜索
          </a>
          <a href="/about" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
            关于
          </a>
        </div>
      </div>
    </nav>
  );
}
