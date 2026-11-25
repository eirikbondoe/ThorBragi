export function Mark({ className = "h-12 w-12" }: { className?: string }) {
  return <img src="/mark.png" alt="" className={`${className} rounded-md object-cover`} />;
}

export function BondovaMark() {
  return (
    <span className="inline-flex items-center gap-2">
      <Mark className="h-7 w-7" />
      <span className="text-[11px] leading-tight text-muted">en del av BONDOVA</span>
    </span>
  );
}

export function Logo({ large = false }: { large?: boolean }) {
  return (
    <span className={large ? "flex items-center gap-4" : "inline-flex items-center gap-2"}>
      <Mark className={large ? "h-16 w-16 shrink-0" : "h-10 w-10 shrink-0"} />
      <span className="min-w-0">
        <h1 className={large ? "font-display text-4xl leading-none tracking-tight" : "font-display text-lg leading-none tracking-tight"}>
          ThorSound
        </h1>
        <p className="mt-0.5 text-[10px] tracking-[0.16em] text-muted uppercase">en del av Bondova</p>
      </span>
    </span>
  );
}