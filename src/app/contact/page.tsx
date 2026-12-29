import type { Metadata } from "next";
import Image from "next/image";
import { Suspense } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import group from "@/assets/group.jpg";
import { directions, instagramUrl, mapEmbed, site, whatsapp } from "@/content/site";
import { EnquiryForm } from "@/components/EnquiryForm";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description: "Message Calum McNeill on WhatsApp, email or the enquiry form to book a free consultation at Elation Fitness Training, 419 Balmore Road, G22 6NU.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  const delivers = Boolean(process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM && process.env.ENQUIRY_TO);
  const row = "flex min-h-[72px] items-center gap-4 border-b border-white/20 py-4 text-[clamp(17px,1.5vw,21px)] font-medium transition-colors hover:text-electric";
  return (
    <>
      <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section className="on-dark bg-navy text-white" aria-labelledby="contact-h">
          <div className="px-[max(22px,5vw)] pb-14 pt-32 lg:sticky lg:top-0 lg:pb-16 lg:pt-40">
            <h1 id="contact-h" className="display d-lg">Let’s talk about your goals.</h1>
            <p className="lead mt-6 max-w-[40ch] text-white/90">Your consultation is free, and so is your first 45-minute in-person taster.</p>
            <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn btn-blue mt-8 w-full"><WhatsAppIcon size={24} />Message on WhatsApp</a>
            <div className="mt-6 border-t border-white/20">
              <a className={row} href={site.phoneHref}><Phone size={22} aria-hidden />{site.phoneDisplay}</a>
              <a className={row} href={`mailto:${site.email}`}><Mail size={22} className="shrink-0" aria-hidden /><span className="min-w-0 break-words">{site.email}</span></a>
              {instagramUrl && <a className={row} href={instagramUrl} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={22} aria-hidden />Instagram: @{site.instagram}</a>}
            </div>
          </div>
        </section>
        <section id="enquire" className="px-[max(22px,5vw)] py-16 lg:pb-28 lg:pt-40" aria-labelledby="enquire-h">
          <h2 id="enquire-h" className="title t-md">Book your free consultation</h2>
          <Suspense fallback={<p className="mt-6 min-h-[900px]">Loading the form…</p>}><EnquiryForm delivers={delivers} /></Suspense>
        </section>
      </div>

      <section className="on-dark bg-deep text-white" aria-labelledby="find">
        <div className="mx-auto grid max-w-[1520px] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-[max(22px,5vw)] py-16 lg:col-span-4 lg:pr-8">
            <h2 id="find" className="title t-lg">Train at Elation</h2>
            <address className="lead mt-7 not-italic"><span className="font-semibold">{site.gym}</span>{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="btn btn-white mt-8 self-start">Get directions<ArrowUpRight size={20} aria-hidden /></a>
          </div>
          <div className="photo relative aspect-[5/4] lg:col-span-4 lg:aspect-auto lg:min-h-[600px]"><Image src={group} alt="Black turf with white lanes and a training group beneath hexagonal lights" fill sizes="(min-width:1024px) 34vw, 100vw" className="object-cover object-[50%_40%]" /></div>
          <iframe title="Map showing Elation Fitness Training" src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[380px] w-full border-0 bg-paper lg:col-span-4 lg:h-full" />
        </div>
      </section>
    </>
  );
}
