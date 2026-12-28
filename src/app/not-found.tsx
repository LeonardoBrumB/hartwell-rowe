import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="wrap grid min-h-[100dvh] content-center justify-items-start gap-4 py-16">
      <h1 className="h2">No record of that page.</h1>
      <p className="m-0 max-w-md text-lg">The page you asked for does not exist or has moved. Everything else is where you left it.</p>
      <Link className="btn mt-4" href="/">Back to Hartwell &amp; Rowe</Link>
    </main>
  );
}
