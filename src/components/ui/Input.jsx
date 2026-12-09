export default function Input({
  label,
  name,
  registration,
  error,
  className = "",
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label
          htmlFor={name}
          className="mb-2 block text-sm font-semibold text-hossidev-dark"
        >
          {label}
        </label>
      )}

      <input
        id={name}
        name={name}
        {...registration}
        {...props}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`w-full rounded-lg border bg-white px-4 py-3 text-sm text-hossidev-dark outline-none transition-all placeholder:text-hossidev-dark/40 focus:ring-2 focus:ring-hossidev-primary/10 ${
          error
            ? "border-red-500 focus:border-red-500"
            : "border-hossidev-primary/20 focus:border-hossidev-primary"
        }`}
      />

      {error && (
        <p
          id={`${name}-error`}
          className="mt-2 text-xs text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
