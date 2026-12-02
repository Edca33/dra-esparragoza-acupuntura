/** Marcador visible de un dato que falta completar en content.ts. */
export function Pending({ children }: { children: React.ReactNode }) {
  return (
    <mark className="bg-sun/60 text-ink px-1.5 py-0.5 font-body text-[0.85em] not-italic font-medium rounded-sm [box-decoration-break:clone]">
      [PENDIENTE: {children}]
    </mark>
  );
}
