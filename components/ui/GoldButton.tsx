import Link from "next/link";

interface GoldButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export default function GoldButton({
  href,
  onClick,
  children,
  variant = "solid",
  size = "md",
  className = "",
  external = false,
  type = "button",
  disabled = false,
}: GoldButtonProps) {
  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-full font-body font-medium tracking-wide transition-all duration-300 ${sizes[size]} ${className}`;

  const variantClasses = {
    solid: "text-white hover:opacity-90 hover:shadow-gold disabled:opacity-50",
    outline:
      "border border-[#8B7500] text-[#8B7500] hover:bg-[#8B7500] hover:text-white disabled:opacity-50",
    ghost: "text-[#8B7500] hover:bg-[#8B7500]/10 disabled:opacity-50",
  };

  const solidStyle = variant === "solid" ? { background: "linear-gradient(135deg, #8B7500, #CBAA20)" } : {};

  const classes = `${baseClasses} ${variantClasses[variant]}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        style={solidStyle}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      style={solidStyle}
    >
      {children}
    </button>
  );
}
