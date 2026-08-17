type Props = { size?: number; className?: string };

const base = (s: number) => ({
  width: s,
  height: s,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function Malha({ size = 30, className }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--tinta)" />
      <path d="M7 22V10l5 6 5-6v12" stroke="var(--papel)" strokeWidth="2.2" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="23" cy="12" r="2.6" fill="var(--marca)" />
      <path d="M23 16v6" stroke="var(--papel)" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Seta({ size = 14, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Confere({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function Alerta({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <path d="M12 9v4.5" />
      <path d="M10.3 3.9L2.6 17.4A1.9 1.9 0 004.2 20.3h15.6a1.9 1.9 0 001.6-2.9L13.7 3.9a1.9 1.9 0 00-3.4 0z" />
      <path d="M12 17.2h.01" />
    </svg>
  );
}

export function Olho({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.7" />
    </svg>
  );
}

export function Cadeado({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <rect x="4" y="10.5" width="16" height="10" rx="2" />
      <path d="M8 10.5V7.4a4 4 0 018 0v3.1" />
    </svg>
  );
}

export function Lupa({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="M20 20l-4.4-4.4" />
    </svg>
  );
}

export function Camadas({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 13l9 5 9-5" />
    </svg>
  );
}

export function Rastro({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <path d="M12 7.5V12l2.8 1.7" />
      <circle cx="12" cy="12" r="8.5" />
    </svg>
  );
}

export function Nuvem({ size = 18, className }: Props) {
  return (
    <svg {...base(size)} className={className} aria-hidden="true">
      <path d="M17.3 18.5H7a4.5 4.5 0 01-.6-8.96A6 6 0 0118 10.6a4 4 0 01-.7 7.9z" />
    </svg>
  );
}
