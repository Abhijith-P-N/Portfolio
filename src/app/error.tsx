"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md rounded-xl border border-border bg-surface p-8 text-center">
        <div className="font-mono text-4xl text-danger">!</div>
        <h1 className="mt-3 text-xl font-bold text-foreground">An error occurred</h1>
        <p className="mt-2 text-sm text-muted">
          The application hit an unexpected error. This is a secure, read-only
          terminal; nothing on your system was affected.
        </p>
        {error?.digest && (
          <p className="mt-3 break-all font-mono text-[11px] text-muted">digest: {error.digest}</p>
        )}
        <button
          onClick={reset}
          className="mt-5 rounded-md border border-accent/40 px-4 py-2 font-mono text-sm text-accent transition-colors hover:bg-accent/10"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
