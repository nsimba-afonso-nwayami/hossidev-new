export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  disabled = false,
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
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`
        inline-flex items-center justify-center gap-3
        rounded-md cursor-pointer font-semibold
        transition-all duration-300
        disabled:opacity-60 disabled:cursor-not-allowed
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
      `}
      {...props}
    >
      {isLoading && (
        <i className="fas fa-spinner fa-spin" aria-hidden="true" />
      )}

      {children}
    </button>
  );
}
