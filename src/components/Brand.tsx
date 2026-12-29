import Link from "next/link";
import { site } from "@/content/site";

export function Brand({ large = false }: { large?: boolean }) {
  return (
    <Link href="/" aria-label="Elationcal, home" className="inline-block leading-none">
      <span className={`mark block ${large ? "text-[clamp(27px,6.2vw,104px)]" : "text-[17px] sm:text-[19px]"}`}>{site.brand}</span>
      <span className={`block ${large ? "mt-4 text-sm sm:mt-6 sm:text-lg" : "mt-[7px] text-[10px] sm:text-[11px]"} text-white/75`}>{site.descriptor}</span>
    </Link>
  );
}
