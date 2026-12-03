import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A quiet browser-window frame for product screenshots. Gives every screenshot the
 * same proportions and chrome regardless of its source size.
 */
export default function ScreenFrame({
  src,
  alt,
  sizes,
  priority,
  aspect = "aspect-[16/10]",
  className,
  imageClassName,
  label,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  aspect?: string;
  className?: string;
  imageClassName?: string;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[14px] md:rounded-[18px] bg-white ring-1 ring-line shadow-[0_30px_80px_-30px_rgba(11,13,18,0.25)]",
        className
      )}
    >
      <div className="flex h-8 md:h-9 items-center gap-1.5 border-b border-line bg-[#fafaf8] px-3.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5e4df]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5e4df]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#e5e4df]" />
        {label && (
          <span className="mx-auto hidden sm:block rounded-md bg-white px-3 py-0.5 text-[11px] text-subtle ring-1 ring-line">
            {label}
          </span>
        )}
      </div>
      <div className={cn("relative w-full overflow-hidden bg-paper", aspect)}>
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover object-top", imageClassName)} />
      </div>
    </div>
  );
}
