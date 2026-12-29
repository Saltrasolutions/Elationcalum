import Link from "next/link";
import { instagramUrl, nav, site, whatsapp } from "@/content/site";
import { Brand } from "./Brand";

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden bg-navy pb-28 pt-16 text-white lg:pb-10 lg:pt-24">
      <div className="wrap">
        <Brand large />
        <div className="mt-14 grid gap-10 border-t border-white/25 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6">
            {nav.map((n) => <Link key={n.href} href={n.href} className="flex min-h-11 items-center font-semibold hover:underline">{n.label}</Link>)}
            <Link href="/prices#cancellation" className="flex min-h-11 items-center font-semibold hover:underline">Cancellation policy</Link>
          </nav>
          <div className="flex flex-col items-start">
            <a className="flex min-h-11 items-center font-semibold hover:underline" href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp Calum</a>
            <a className="flex min-h-11 items-center font-semibold hover:underline" href={site.phoneHref}>{site.phoneDisplay}</a>
            <a className="flex min-h-11 items-center font-semibold hover:underline" href={`mailto:${site.email}`}>{site.email}</a>
            {instagramUrl && <a className="flex min-h-11 items-center font-semibold hover:underline" href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>}
          </div>
          <address className="pt-2 not-italic text-white/80"><strong className="text-white">{site.gym}</strong><br />{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
        </div>
      </div>
    </footer>
  );
}
