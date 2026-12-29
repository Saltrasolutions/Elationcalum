import Link from "next/link";
import { site } from "@/content/site";

export function Brand() {
  return (
    <Link href="/" aria-label="Elationcal, home" className="inline-block leading-none">
      <span className="display block text-[31px] !leading-[.8] !tracking-[.015em] sm:text-[36px]">{site.brand}</span>
      <span className="mt-[7px] block text-[10px] text-white/75 sm:text-[11.5px]">{site.descriptor}</span>
    </Link>
  );
}
