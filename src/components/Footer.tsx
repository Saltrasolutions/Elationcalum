import Link from "next/link";
import { instagramUrl, nav, site, whatsapp } from "@/content/site";

export function Footer() {
  const a = "flex min-h-11 items-center transition-colors hover:text-electric";
  return (
    <footer className="overflow-hidden bg-coal pb-24 pt-16 lg:pb-0 lg:pt-24">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
        <address className="lead not-italic lg:col-span-4"><strong className="font-semibold">{site.gym}</strong>{site.address.map((l) => <span key={l} className="block text-mute">{l}</span>)}</address>
        <div className="flex flex-col items-start lg:col-span-4">
          <a className={a} href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp Calum</a>
          <a className={a} href={site.phoneHref}>{site.phoneDisplay}</a>
          <a className={a} href={`mailto:${site.email}`}>{site.email}</a>
          {instagramUrl && <a className={a} href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>}
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 sm:col-span-2 lg:col-span-4">
          {nav.map((n) => <Link key={n.href} href={n.href} className={a}>{n.label}</Link>)}
          <Link href="/prices#cancellation" className={a}>Cancellation policy</Link>
        </nav>
      </div>
      <div className="wrap mt-14 lg:mt-24">
        <p className="text-mute">{site.descriptor}</p>
        <Link href="/" aria-label="Elationcal, back to home" className="display mt-4 block whitespace-nowrap text-[23.2vw] lg:text-[min(24vw,424px)] !leading-[.74] transition-colors duration-500 hover:text-blue lg:-mb-[.05em]">{site.brand}</Link>
      </div>
    </footer>
  );
}
