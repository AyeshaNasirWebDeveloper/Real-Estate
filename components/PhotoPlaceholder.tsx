import Image from "next/image";
import { ImageIcon } from "lucide-react";

/**
 * PhotoPlaceholder
 * ------------------------------------------------------------------
 * This project ships without licensed property photography or an
 * Unsplash/MLS API key wired in, so this component renders a premium
 * duotone placeholder instead of guessing at hotlinked image URLs
 * that could break or misattribute someone else's photo.
 *
 * To go live: pass a real `src` (from your MLS media feed, a signed
 * S3/CDN URL, or the Unsplash API once you have a key) and this
 * component will render a real optimized next/image instead.
 * ------------------------------------------------------------------
 */
export default function PhotoPlaceholder({
  hue = "#6b7f8c",
  label,
  src,
  alt = "",
  className = "",
  priority = false,
}: {
  hue?: string;
  label?: string;
  src?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <div
      className={`absolute inset-0 border border-white/10 flex items-center justify-center ${className}`}
      style={{
        // Brighter, more saturated than the surrounding ink background on
        // purpose — a placeholder that blends into the page background
        // reads as a broken/blank image rather than an intentional slot.
        background: `linear-gradient(155deg, ${hue} 0%, #14171a 115%), radial-gradient(120% 90% at 85% 15%, ${hue}aa, transparent 65%)`,
      }}
      role="img"
      aria-label={alt}
    >
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
        }}
      />
      <ImageIcon size={28} strokeWidth={1.25} className="text-bone/35 relative" />
      {label && (
        <span className="absolute bottom-3 right-3 font-mono text-[9px] tracking-[0.14em] uppercase text-bone/50">
          {label}
        </span>
      )}
    </div>
  );
}
