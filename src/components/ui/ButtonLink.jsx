import Link from "next/link";

export default function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  ...props
}) {
  const variants = {
    primary:
      "bg-hossidev-primary text-white hover:bg-hossidev-secondary",

    secondary:
      "bg-hossidev-secondary text-white hover:bg-hossidev-primary",

    outline:
      "border border-hossidev-primary text-hossidev-primary hover:bg-hossidev-primary hover:text-white",

    light:
      "bg-white text-hossidev-primary hover:bg-hossidev-light",

    "light-outline":
      "border border-white/70 bg-transparent text-white hover:bg-white hover:text-hossidev-primary",

    danger:
      "bg-red-600 text-white hover:bg-red-700",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <Link
      href={href}
      className={`
        inline-flex items-center justify-center gap-3
        rounded-md font-semibold
        transition-all duration-300
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
      `}
      {...props}
    >
      {children}
    </Link>
  );
}
