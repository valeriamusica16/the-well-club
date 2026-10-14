import Image from "next/image";

import { productImage } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function ProductPhoto({
  slug,
  name,
  sizes,
  preload = false,
  className,
  imageClassName,
}: {
  slug: string;
  name: string;
  sizes: string;
  preload?: boolean;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <div className={cn("relative aspect-square overflow-hidden bg-photo", className)}>
      <Image
        src={productImage(slug)}
        alt={`${name}, The Well Club`}
        fill
        sizes={sizes}
        preload={preload}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
