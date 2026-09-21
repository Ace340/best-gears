// ============================================================
// ⚠️ DIVULGACIÓN DE AFILIADOS — requerida por Amazon ToS
// Se muestra al inicio de cada guía con links
// ============================================================


export default function AffiliateDisclosure({ locale }: { locale: string }) {
  return (
    <p className="mb-6 text-[11px] leading-relaxed text-stone-400">
      ⓘ {locale === "es"
        ? "Como afiliados de Amazon, ganamos una comisión por compras calificadas — el precio es el mismo para ti."
        : "As Amazon affiliates, we earn a commission on qualifying purchases — at no extra cost to you."}
    </p>
  );
}
