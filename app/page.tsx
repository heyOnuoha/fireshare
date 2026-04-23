import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Uploader } from "@/components/Uploader";

export default function Home() {
  const apiKey = process.env.NEXT_PUBLIC_FILESTACK_API_KEY ?? "";

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b border-border bg-paper/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/" className="inline-flex">
            <Logo />
          </Link>
          <a
            href="https://www.filestack.com"
            target="_blank"
            rel="noreferrer" 
            className="text-sm text-ink-muted hover:text-ink"
          >
            Powered by Filestack ↗
          </a>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-6 py-16 sm:py-24">
        <div className="w-full max-w-2xl">
          <div className="mb-8 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-paper px-3 py-1 text-xs font-medium text-ink-muted shadow-card">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              File sharing, on fire
            </span>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-ink sm:text-5xl">
              Share a file. <span className="text-brand">Get a link.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-md text-pretty text-base text-ink-muted">
              Drop a file (up to 500 KB) and we&apos;ll store it on Filestack
              and hand you a link you can send anywhere.
            </p>
          </div>

          <Uploader apiKey={apiKey} />

          {!apiKey && (
            <p className="mt-4 text-center text-xs text-ink-muted">
              Set{" "}
              <code className="font-mono">NEXT_PUBLIC_FILESTACK_API_KEY</code>{" "}
              in <code className="font-mono">.env.local</code> to enable
              uploads.
            </p>
          )}
        </div>
      </main>

      <footer className="border-t border-border bg-paper/60">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-xs text-ink-muted">
          <span>Built with Filestack</span>
          <span>© {new Date().getFullYear()} Fireshare</span>
        </div>
      </footer>
    </div>
  );
}
