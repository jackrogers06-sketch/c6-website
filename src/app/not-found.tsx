import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-c6 flex min-h-svh flex-col items-start justify-center">
      <p className="eyebrow text-lime">404</p>
      <h1 className="mt-4 text-5xl font-semibold">This page doesn’t exist.</h1>
      <Link href="/" className="btn-lime mt-10">Back to C6</Link>
    </main>
  );
}
