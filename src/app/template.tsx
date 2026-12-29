"use client";
import { useEffect, useState } from "react";

let visited = false;

/** Eases each page in when moving around the site. The first page shows at once, so nothing delays it. */
export default function Template({ children }: { children: React.ReactNode }) {
  const [moved] = useState(() => visited);
  useEffect(() => { visited = true; }, []);
  return <div className={moved ? "page-in" : undefined}>{children}</div>;
}
