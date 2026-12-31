import Link from "next/link";

export default function NotFound() {
  return (
    <main className="column py-18">
      <h1>Page not found</h1>
      <p className="mt-4">There’s nothing at this address. It may have moved when the site was rebuilt.</p>
      <p className="mt-4">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
      </p>
    </main>
  );
}
