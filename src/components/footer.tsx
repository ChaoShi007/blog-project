import { Github, Rss } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-tertiary text-sm">
            © 2026 MyTechBlog. Built with Next.js & Velite.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="/feed.xml"
              className="text-text-tertiary hover:text-text-primary transition-colors"
              aria-label="RSS Feed"
            >
              <Rss size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
