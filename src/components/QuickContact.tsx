"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsapp } from "@/content/site";
import { BOOK } from "@/content/services";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Floating WhatsApp button, joined on phones by a booking bar once the first screen has passed. */
export function QuickContact() {
  const contact = usePathname() === "/contact";
  const [past, setPast] = useState(false);
  useEffect(() => {
    const f = () => setPast(window.scrollY > window.innerHeight * 0.7);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const bar = past && !contact;
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-end gap-2.5 p-3 pb-[max(12px,env(safe-area-inset-bottom))] lg:p-5">
      {!contact && (
        <Link href={BOOK} inert={!bar} className={`btn btn-blue flex-1 !min-h-[54px] shadow-lg shadow-black/40 lg:hidden ${bar ? "pointer-events-auto" : "translate-y-24"} transition-transform! duration-300`}>
          Book free consultation
        </Link>
      )}
      <a href={whatsapp()} target="_blank" rel="noopener noreferrer" aria-label="Message Calum on WhatsApp"
        className={`${past ? "" : "max-lg:invisible"} pointer-events-auto grid size-[54px] shrink-0 place-items-center bg-white text-coal shadow-lg shadow-black/40 transition-colors hover:bg-electric lg:size-14`}>
        <WhatsAppIcon size={25} />
      </a>
    </div>
  );
}
