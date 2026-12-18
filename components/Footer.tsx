import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1200px] px-8 pb-8">
      <div className="max-w-[1040px] border-t border-neutral-300 pt-5">
        <Link
          href="/"
          className="text-[12px] tracking-[0.12em] text-neutral-600 transition-opacity hover:opacity-50"
        >
          CONTRECHAMP
        </Link>

        <p className="mt-2 text-[11px] leading-5 text-neutral-500">
          映画から世界へ向けて思考を開く
        </p>

        <nav className="mt-1.5 flex flex-wrap gap-x-6 gap-y-2">
          <Link
            href="/"
            className="text-[10px] tracking-[0.15em] text-neutral-800 transition-opacity hover:opacity-50"
          >
            HOME
          </Link>

          <Link
            href="/about"
            className="text-[10px] tracking-[0.15em] text-neutral-800 transition-opacity hover:opacity-50"
          >
            ABOUT
          </Link>

          <Link
            href="/contribution"
            className="text-[10px] tracking-[0.15em] text-neutral-800 transition-opacity hover:opacity-50"
          >
            CONTRIBUTION
          </Link>
        </nav>

        <p className="mt-1.5 text-[10px] tracking-[0.08em] text-neutral-400">
          © 2027 CONTRECHAMP
        </p>
      </div>
    </footer>
  );
}