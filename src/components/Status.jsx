export default function Status({ title, message, tone = "info" }) {
  const toneClasses =
    tone === "error"
      ? "border-red-400/20 bg-red-400/10 text-red-100"
      : "border-white/10 bg-white/5 text-zinc-100";

  return (
    <div className={`rounded-2xl border p-4 ${toneClasses}`}>
      <div className="font-medium">{title}</div>
      {message ? <div className="mt-1 text-sm text-white/80">{message}</div> : null}
    </div>
  );
}

