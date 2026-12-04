import Image from "next/image";

interface OrgLogoProps {
  src: string;
  /** Intrinsic size of the (trimmed) logo file; sets the aspect ratio. */
  width: number;
  height: number;
  name: string;
  /** "badge" = white rounded chip, for use on dark hero backgrounds. "plain" = bare logo, for white cards. */
  variant?: "badge" | "plain";
  /** Rendered height in px. */
  displayHeight?: number;
  className?: string;
}

export default function OrgLogo({
  src,
  width,
  height,
  name,
  variant = "plain",
  displayHeight = 48,
  className = "",
}: OrgLogoProps) {
  const img = (
    <Image
      src={src}
      alt={`${name} logo`}
      width={width}
      height={height}
      style={{ height: displayHeight, width: "auto" }}
      className="object-contain"
    />
  );

  if (variant === "badge") {
    return (
      <div
        className={`inline-flex items-center justify-center bg-white rounded-2xl px-6 py-4 shadow-lg ${className}`}
      >
        {img}
      </div>
    );
  }
  return <div className={`flex items-center ${className}`}>{img}</div>;
}
