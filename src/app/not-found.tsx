import Link from "next/link";
import Stamp from "@/components/stamp";

export default function NotFound() {
  return (
    <main className="wrap grid min-h-dvh content-center justify-items-start py-16">
      <Stamp className="stamp-in mb-8 -rotate-6 border-4 px-5 py-2 text-4xl uppercase">Void</Stamp>
      <h1 className="display text-6xl sm:text-8xl">Page not found</h1>
      <p className="mt-6 max-w-[48ch] text-xl">
        There’s nothing at this address. It may have moved when the site was rebuilt.
      </p>
      <Link href="/" className="btn btn-accent mt-8">
        Go to the home page
      </Link>
    </main>
  );
}
