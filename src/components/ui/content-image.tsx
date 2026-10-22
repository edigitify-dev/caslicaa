import { CmsImage as Image } from "@/components/cms/content";
import { type ImageProps } from "next/image";

/**
 * Drop-in replacement for next/image used for DB-backed content (products,
 * blog posts, case studies). The admin upload route already resizes and
 * re-encodes these to WebP before they land in R2, so re-running them
 * through Vercel's optimizer would just burn cache write/read units for no
 * quality gain. Local /public paths (root-relative strings) are left alone
 * and still get optimized normally.
 */
export function ContentImage(props: ImageProps) {
  const isRemote =
    typeof props.src === "string" && /^https?:\/\//.test(props.src);
  return <Image {...props} unoptimized={isRemote || props.unoptimized} />;
}
