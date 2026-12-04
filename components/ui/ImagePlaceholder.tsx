import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  /** Recommended source size in px. Sets the aspect ratio and the on-screen label. */
  width: number;
  height: number;
  /** Once set, the placeholder is replaced by the real (cropped-to-fit) image. */
  src?: string | null;
  alt?: string;
  /** Short hint shown above the dimensions, e.g. "Portrait". */
  label?: string;
  tone?: "light" | "dark";
  /** Tailwind radius class; the placeholder border inherits it. */
  rounded?: string;
  /** `sizes` hint for next/image; describe the rendered width. */
  sizes?: string;
  preload?: boolean;
  /** CSS object-position for the cropped image, e.g. "50% 70%". Defaults to centre. */
  position?: string;
  className?: string;
  /** Overlay content (captions etc.) drawn above the placeholder/image. */
  children?: React.ReactNode;
}

// Hosts allowed in next.config.ts. Anything else (e.g. a hand-pasted cover URL)
// is served as-is, since next/image throws for unconfigured remote hosts.
const OPTIMIZABLE = /^(\/(?!\/)|https:\/\/(res\.cloudinary\.com|images\.unsplash\.com)\/)/;

const tones = {
  light: {
    box: "bg-gradient-to-br from-[#F0EAD8] to-[#F9F7F2] border-[#D9C9A3]",
    text: "text-[#8A7A5A]",
  },
  dark: {
    box: "bg-gradient-to-br from-[#2C5F2D] to-[#143015] border-[#8B7500]/40",
    text: "text-[#CBAA20]/70",
  },
};

export default function ImagePlaceholder({
  width,
  height,
  src,
  alt = "",
  label,
  tone = "light",
  rounded = "rounded-2xl",
  sizes,
  preload = false,
  position,
  className = "",
  children,
}: ImagePlaceholderProps) {
  const t = tones[tone];

  return (
    <div
      className={`relative overflow-hidden ${rounded} ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          unoptimized={!OPTIMIZABLE.test(src)}
          className="object-cover"
          style={position ? { objectPosition: position } : undefined}
        />
      ) : (
        <div
          aria-hidden="true"
          className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 border border-dashed rounded-[inherit] ${t.box} ${t.text}`}
        >
          <ImageIcon size={20} strokeWidth={1.5} />
          {label && (
            <span className="font-body text-[10px] tracking-widest uppercase opacity-80">{label}</span>
          )}
          <span className="font-body text-xs tracking-wide">
            {width} × {height} px
          </span>
        </div>
      )}
      {children}
    </div>
  );
}
