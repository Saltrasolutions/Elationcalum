import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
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
  const row = "flex min-h-[70px] items-center gap-4 border-b border-line py-4 text-[clamp(17px,1.5vw,22px)] font-medium transition-colors hover:text-electric";
  return (
    <>
      <section className="overflow-hidden bg-coal pt-32 lg:pt-44" aria-labelledby="contact-h">
        <div className="wrap"><h1 id="contact-h" className="display d-max"><span className="line"><span>Let’s talk</span></span>{" "}<span className="line"><span>about your goals.</span></span></h1></div>
      </section>

      <div className="wrap grid items-start gap-x-[6vw] gap-y-16 pb-20 pt-10 lg:grid-cols-12 lg:pb-36 lg:pt-20">
        <section className="lg:sticky lg:top-32 lg:col-span-5" aria-label="Contact details">
          <p className="say max-w-[24ch]">Your consultation is free, and so is your first 45-minute <span className="whitespace-nowrap">in-person</span> taster.</p>
          <a href={whatsapp()} target="_blank" rel="noopener noreferrer" className="btn btn-white mt-9 !min-h-[66px] w-full !text-[18px]"><WhatsAppIcon size={26} />Message on WhatsApp</a>
          <div className="mt-6">
            <a className={row} href={site.phoneHref}><Phone size={22} strokeWidth={1.6} aria-hidden />{site.phoneDisplay}</a>
            <a className={row} href={`mailto:${site.email}`}><Mail size={22} strokeWidth={1.6} className="shrink-0" aria-hidden /><span className="min-w-0 break-words">{site.email}</span></a>
            {instagramUrl && <a className={row} href={instagramUrl} target="_blank" rel="noopener noreferrer"><ArrowUpRight size={22} strokeWidth={1.6} aria-hidden />Instagram: @{site.instagram}</a>}
          </div>
        </section>
        <section id="enquire" className="scroll-mt-24 bg-graphite px-[max(22px,4vw)] py-12 max-lg:-mx-[max(22px,4vw)] lg:col-span-7 lg:py-16" aria-labelledby="enquire-h">
          <h2 id="enquire-h" className="display d-lg">Book your free consultation</h2>
          <Suspense fallback={<p className="mt-6 min-h-[900px]">Loading the form…</p>}><EnquiryForm delivers={delivers} /></Suspense>
        </section>
      </div>

      <section className="bg-blue lg:grid lg:grid-cols-12" aria-labelledby="find">
        <div className="flex flex-col justify-between gap-12 px-[max(22px,4vw)] py-16 lg:col-span-6 lg:py-20">
          <h2 id="find" className="display d-xl">Train at Elation</h2>
          <div>
            <address className="lead not-italic"><span className="font-semibold">{site.gym}</span>{site.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <a href={directions} target="_blank" rel="noopener noreferrer" className="btn btn-white mt-8">Get directions<ArrowUpRight size={20} aria-hidden /></a>
          </div>
        </div>
        <iframe title="Map showing Elation Fitness Training" src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[440px] w-full border-0 bg-steel grayscale lg:col-span-6 lg:h-full lg:min-h-[640px]" />
      </section>
    </>
  );
}
