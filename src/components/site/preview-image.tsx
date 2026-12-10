import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface PreviewImageProps {
  src: string;
  alt: string;
  /** Extra classes for the sizing wrapper. */
  className?: string;
  /** Extra classes for the image itself (hover zoom, filters). */
  imageClassName?: string;
  loading?: "lazy" | "eager";
  /** "cover" fills a sized box; "natural" lets the photo set the height. */
  fit?: "cover" | "natural";
}

/**
 * Photo with a dreamy loading state: the studio mark floats and blinks over the
 * empty frame, then the decoded image fades in over it.
 */
export const PreviewImage = ({
  src,
  alt,
  className,
  imageClassName,
  loading = "lazy",
  fit = "cover",
}: PreviewImageProps) => {
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setLoaded(false);
    const image = imageRef.current;
    // Cached images can finish before React attaches onLoad.
    if (image?.complete && image.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <span
      className={cn(
        "relative block overflow-hidden bg-surface",
        fit === "natural" && !loaded && "min-h-[200px]",
        className,
      )}
    >
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        loading={loading}
        crossOrigin="anonymous"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn(
          "transition-opacity duration-700 ease-out",
          fit === "cover" ? "h-full w-full object-cover object-center" : "h-auto w-full",
          loaded ? "opacity-100" : "opacity-0",
          imageClassName,
        )}
      />

      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 flex items-center justify-center bg-surface transition-opacity duration-500 ease-out",
          loaded ? "opacity-0" : "opacity-100",
        )}
      >
        <span className="preview-halo absolute h-24 w-24 rounded-full bg-[#FFC800]/15 blur-2xl" />
        <img
          src="/stasmob-icon.svg"
          alt=""
          className="preview-logo relative h-10 w-10 drop-shadow-[0_0_18px_rgba(255,200,0,0.35)]"
        />
      </span>
    </span>
  );
};
