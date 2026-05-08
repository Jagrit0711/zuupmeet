import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/30 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <img src="/images/zuup-logo.png" alt="Zuup" className="h-7 w-7" />
            <span className="font-bold text-lg">
              Zuup <span className="text-primary">Meet</span>
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Free, browser‑based video conferencing powered by Jitsi. Built for the
            Zuup ecosystem.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/" className="hover:text-foreground">Home</Link></li>
            <li><Link to="/schedule" className="hover:text-foreground">Schedule</Link></li>
            <li><a href="https://meet.jit.si" target="_blank" rel="noreferrer" className="hover:text-foreground">Powered by Jitsi</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Zuup</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="https://zuup.dev" target="_blank" rel="noreferrer" className="hover:text-foreground">Zuup</a></li>
            <li><a href="https://code.zuup.dev" target="_blank" rel="noreferrer" className="hover:text-foreground">Zuup Code</a></li>
            <li><a href="https://zuup.dev" target="_blank" rel="noreferrer" className="hover:text-foreground">Zuup Cloud</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="https://jitsi.github.io/handbook/" target="_blank" rel="noreferrer" className="hover:text-foreground">Docs</a></li>
            <li><a href="mailto:hello@zuup.dev" className="hover:text-foreground">Contact</a></li>
            <li><a href="https://github.com/Jagrit0711" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <span>© 2026 Zuup · Made by Jagrit Sachdev</span>
          <div className="flex items-center gap-4">
            <a href="https://jitsi.github.io/handbook/" target="_blank" rel="noreferrer" className="hover:text-foreground">Docs</a>
            <a href="https://zuup.dev" target="_blank" rel="noreferrer" className="hover:text-foreground">Zuup</a>
            <a href="https://code.zuup.dev" target="_blank" rel="noreferrer" className="hover:text-foreground">Zuup Code</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
