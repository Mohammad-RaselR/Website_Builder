import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-stone-warm px-6 py-20">
      <div className="max-w-md border border-stone-line bg-white p-10 text-center space-y-4">
        <div className="font-mono text-xs font-bold uppercase tracking-widest text-crimson">404</div>
        <h1 className="font-display text-3xl font-bold text-navy">Page Not Found</h1>
        <p className="text-sm text-ink-muted">
          The page you requested could not be found. Return to AL NASR General Contracting homepage or request an RFQ.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link href="/" className="bg-navy px-5 py-2.5 text-xs font-bold uppercase text-white">
            Home
          </Link>
          <Link href="/services" className="border border-stone-line px-5 py-2.5 text-xs font-bold uppercase text-navy">
            Services
          </Link>
        </div>
      </div>
    </div>
  );
}

