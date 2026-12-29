import { ArrowUpRight } from "lucide-react";
import { instagramUrl, site } from "@/content/site";

export function InstagramLink() {
  if (!instagramUrl) return null;
  return (
    <section aria-label="Instagram" className="bg-graphite">
      <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="wrap group flex items-center justify-between gap-6 py-10 transition-colors hover:text-electric lg:py-14">
        <span className="flex flex-col gap-x-8 gap-y-2 lg:flex-row lg:items-baseline"><span className="display d-md !normal-case">@{site.instagram}</span><span className="text-mute">Follow Calum on Instagram</span></span>
        <ArrowUpRight strokeWidth={1.25} className="size-10 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 lg:size-14" aria-hidden />
      </a>
    </section>
  );
}
