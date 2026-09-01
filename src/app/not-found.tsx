import Link from "next/link";

export default function NotFound() {
  return (
    <div className="cyber-grid flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8">
        <div className="font-mono text-sm text-muted">abhijith@security:~$</div>
        <h1 className="mt-4 font-mono text-4xl font-bold text-accent">404</h1>
        <p className="mt-2 font-mono text-sm text-foreground">Command not found: that page</p>
        <p className="mt-1 font-mono text-xs text-muted">
          The requested route does not exist in this virtual filesystem.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-md border border-accent/40 px-4 py-2 font-mono text-sm text-accent transition-colors hover:bg-accent/10"
        >
          cd ~
        </Link>
      </div>
    </div>
  );
}
