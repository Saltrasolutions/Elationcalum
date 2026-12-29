import Link from "next/link";
import { site } from "@/content/site";

export function Brand({ large = false }: { large?: boolean }) {
  return (
    <Link href="/" aria-label="Elationcal, home" className="inline-block leading-none">
      <span className={`head block ${large ? "text-[clamp(38px,8.6vw,136px)]" : "text-[21px] sm:text-2xl"}`}>{site.brand}</span>
      <span className={`block font-semibold ${large ? "mt-3 text-sm sm:text-lg" : "mt-1 text-[9.5px] sm:text-[10.8px]"}`}>{site.descriptor}</span>
    </Link>
  );
}
