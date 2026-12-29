import Link from "next/link";

export default function NotFound() {
  return (
    <section className="on-dark relative isolate grid min-h-[80svh] items-center overflow-hidden bg-navy pt-24 text-white">
      <div className="wrap py-16"><h1 className="display d-xl">That page isn’t here.</h1><p className="lead mt-6">The link may be old or mistyped.</p><Link href="/" className="btn btn-white mt-8">Back to home</Link></div>
    </section>
  );
}
