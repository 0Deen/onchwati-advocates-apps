import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-28 text-center">
      <h1 className="font-serif text-6xl text-maroon">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">The page you are looking for has moved or does not exist. Try our services or contact the chambers directly.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/services" className="btn btn-primary">Our services</Link>
        <Link href="/contact" className="btn btn-outline">Contact us</Link>
      </div>
    </section>
  );
}
