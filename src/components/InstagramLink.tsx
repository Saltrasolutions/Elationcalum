import { ArrowUpRight } from "lucide-react";
import { instagramUrl, site } from "@/content/site";

export function InstagramLink() {
  if (!instagramUrl) return null;
  return (
    <section aria-label="Instagram" className="py-16 lg:py-24">
      <div className="wrap">
        <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="group grid items-end gap-x-10 gap-y-4 transition-colors duration-300 hover:text-blue lg:grid-cols-[1fr_auto]">
          <span><span className="block text-mute">Follow Calum on Instagram</span>
            <span className="title mt-2 block text-[clamp(40px,8vw,132px)]">@{site.instagram}</span></span>
          <ArrowUpRight strokeWidth={1} className="size-14 transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:translate-x-1.5 max-lg:hidden lg:mb-4 lg:size-24" aria-hidden />
        </a>
      </div>
    </section>
  );
}
