export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-3 py-2 text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/70";
  const styles =
    variant === "ghost"
      ? "bg-transparent text-zinc-100 hover:bg-white/10"
      : variant === "secondary"
        ? "bg-white/10 text-zinc-100 hover:bg-white/15"
        : "bg-violet-500 text-white hover:bg-violet-400";

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}

