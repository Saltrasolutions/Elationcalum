"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { nav, site, whatsapp } from "@/content/site";
import { BOOK } from "@/content/services";
import { Brand } from "./Brand";

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const wide = window.matchMedia("(min-width: 1280px)");
    const onWide = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", onWide);
    return () => { window.removeEventListener("scroll", onScroll); wide.removeEventListener("change", onWide); };
  }, []);

  const close = () => menu.current?.close();
  return (
    <header className={`on-dark fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${solid || path === "/contact" ? "bg-navy" : ""}`}>
      <div className="wrap flex h-[76px] items-center justify-between gap-6">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}
              className="relative py-3 text-[15px] font-semibold after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100">
              {n.label}
            </Link>
          ))}
          <Link href={BOOK} className="btn btn-white !min-h-[46px] !px-5 !py-2.5 !text-[13px]">Book your free consultation</Link>
        </nav>
        <button type="button" onClick={() => menu.current?.showModal()} aria-label="Open menu" className="-mr-2.5 grid size-12 place-items-center xl:hidden"><Menu size={28} aria-hidden /></button>
      </div>

      <dialog ref={menu} aria-label="Menu" className="on-dark m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-blue text-white">
        <div className="wrap flex min-h-full flex-col pb-8">
          <div className="flex h-[76px] shrink-0 items-center justify-between" onClick={(e) => (e.target as Element).closest("a") && close()}>
            <Brand />
            <button type="button" onClick={close} aria-label="Close menu" className="-mr-2.5 grid size-12 place-items-center"><X size={28} aria-hidden /></button>
          </div>
          <nav aria-label="Mobile" className="my-auto py-6">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={close} aria-current={path === n.href ? "page" : undefined}
                className="head flex items-center justify-between border-b border-white/30 py-4 text-[clamp(26px,8vw,40px)] aria-[current=page]:underline decoration-2 underline-offset-8">
                {n.label}<ArrowRight size={24} aria-hidden />
              </Link>
            ))}
          </nav>
          <Link href={BOOK} onClick={close} className="btn btn-white w-full">Book your free consultation</Link>
          <div className="mt-4 flex flex-wrap justify-between gap-x-6">
            <a className="link" href={whatsapp()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="link" href={site.phoneHref}>{site.phoneDisplay}</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
