import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center py-16">
      <h1 className="display text-4xl sm:text-6xl">page not found</h1>
      <p className="mt-5 max-w-[48ch] text-lg text-dim">
        There&apos;s nothing at this address. It may have moved when the site was rebuilt.
      </p>
      <p className="mt-8">
        <Link href="/" className="btn btn-accent">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
