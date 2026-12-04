import Image from "next/image";
import { cn } from "@/lib/cn";

/** Google's official deeplink: opens its source-preferences tool with this site already searched. */
const href = "https://www.google.com/preferences/favorites?q=boostcart.agency";

/** "Add to Preferred Sources" badge shown above the table of contents on blog and research posts. */
export function PreferredSourceBadge({ className }: { className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener" className={cn("block w-fit rounded-full transition-shadow hover:shadow-md", className)}>
      <Image src="/images/google-preferred-source.png" alt="Add BoostCart to your Preferred Sources on Google (opens in a new tab)" width={240} height={45} />
    </a>
  );
}
