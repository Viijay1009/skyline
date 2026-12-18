import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Stand-in for a photograph the hospital has yet to supply. Reserves the exact aspect ratio
 * (no layout shift when the real image lands) and shows the delivery size and brief, so the
 * swap is a one-line change to next/image. Listed in IMAGE_REPLACEMENT_PROMPTS.md.
 */
export function ImagePlaceholder({
  width,
  height,
  alt,
  prompt,
  className,
}: {
  /** Delivery size of the final image, in px. */
  width: number;
  height: number;
  /** Alt text the real image will use. */
  alt: string;
  prompt: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Image coming soon: ${alt}`}
      data-image-placeholder=""
      style={{ aspectRatio: `${width} / ${height}` }}
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border border-dashed border-teal-700/35 bg-teal-50 p-6 text-teal-900 sm:p-8",
        className,
      )}
    >
      <div className="flex items-center gap-3 text-sm font-semibold">
        <ImageIcon className="size-5 text-teal-700" aria-hidden />
        Image placeholder
      </div>
      <div aria-hidden className="space-y-3">
        <p className="font-display text-2xl font-semibold tracking-tight">
          {width} × {height} px
        </p>
        <p className="max-w-[40ch] text-sm leading-relaxed text-teal-900/75">{prompt}</p>
      </div>
    </div>
  );
}
