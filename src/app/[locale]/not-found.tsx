import Link from "next/link";

export default function NotFound() {
  return (
    <main className="h-[100dvh] flex flex-col items-center justify-center px-6 text-center blueprint-grid">
      <h1 className="text-8xl font-bold font-[family-name:var(--font-heading)] text-[var(--accent)] mb-4">
        404
      </h1>
      <p className="text-xl text-[var(--ink)]/60 mb-8 font-[family-name:var(--font-heading)]">
        Page not found
      </p>
      <div className="flex gap-4">
        <Link
          href="/"
          className="px-6 py-3 bg-[var(--accent)] text-white font-semibold rounded-lg hover:opacity-90 transition-opacity font-[family-name:var(--font-heading)]"
        >
          Back to Home
        </Link>
        <Link
          href="/projects"
          className="px-6 py-3 border border-[var(--border)] rounded-lg font-semibold hover:bg-[var(--surface-1)] transition-colors font-[family-name:var(--font-heading)]"
        >
          View Projects
        </Link>
      </div>
    </main>
  );
}
