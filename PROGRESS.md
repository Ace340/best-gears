# 📋 Progreso y Roadmap — DailyWorkGear (Amazon Afiliados)

*Actualizado: 20 de septiembre, 2026 (noche)*

---

## ✅ Lo que hemos hecho (8–21 sept)

### Estrategia (8 sept)
- [x] Análisis de 5 nichos → ganador: **workgear/construcción** (competencia baja, tickets altos, recompra, comunidad latina GTA desatendida)
- [x] 30 keywords en 5 clústeres (`../amazon-affiliate/keywords-workgear.md`)
- [x] Decisión: **sitio de nicho bilingüe ES/EN**, español primero
- [x] Halloween site evaluado y **descartado** (ventana SEO cerrada; energía redirigida al clúster de invierno)

### Desarrollo (8–9 sept)
- [x] Sitio completo: **Next.js 16 + TypeScript + Tailwind 4**, SSG, 25 páginas
- [x] Pipeline MDX con componentes afiliados (`ProductCard`, `CompareTable`, `VerdictBox`, imágenes soportadas)
- [x] SEO técnico: sitemap, robots, JSON-LD, hreflang, breadcrumbs
- [x] Repo: `github.com/Ace340/best-gears` (SSH del server autenticado)
- [x] Deploy: **<https://best-gears.vercel.app>** (auto-deploy por push)

### Marca (10–21 sept)
- [x] **DailyWorkGear confirmado** — live en el sitio (config-driven, `site.config.ts`)
- [x] Tagline: ES *"El equipo que aguanta tu día a día"* / EN *"Gear for the everyday grind"*

### Monetización (9–13 sept)
- [x] Tag real integrado: `acestore079-20` (programa **amazon.ca**)
- [x] **3 artículos completos publicados** (ES + EN), 13 productos monetizados:
  | Artículo | Productos (ASIN) |
  |---|---|
  | Botas baratas que aguantan | KPR M706 `B0FBWNMDD5` · KPR Thinsulate `B08X2V5KFR` · KELODON `B0CFHMP1FJ` · MooseLog `B0H1K2T1YX` |
  | Loncheras térmicas | Lifewit `B0BW3KP1V2` · Expandable `B09Y93RGJC` · TRAVELISIMO eléctrica `B0CHDNV5J4` · Portable `B0BFHPYFR8` |
  | Botas de invierno −30°C | NORTIV 8 `B07FTGY1XR` · Kamik Icebreaker `B0198WPUOQ` · CAT Calibrate `B0BVHFFQPN` · KPR · KELODON |
- [x] Cross-links internos (art. 1 ↔ art. 3)
- [x] **Primer click registrado en Associates** — embudo verificado

### SEO (13–21 sept)
- [x] GSC verificado (etiqueta HTML)
- [x] Sitemap procesado: **SUCCESS, 16 páginas descubiertas** (13 sept)
- [x] Cron semanal: chequeo SEO cada **jueves 2 PM Toronto** → #amazon-affiliate
- [x] **Fix canonical** (17 sept): páginas de categoría declaran su propia canonical + hreflang ES↔EN con slugs de traducción correctos (`translationSlug` en frontmatter) — respuesta al email "Google chose different canonical"
- [x] Vercel Analytics integrado al código *(falta confirmar el toggle Enable en el dashboard)*

### Diseño (21 sept)
- [x] Disclaimer de afiliados: restilizado a línea mínima al **final** de cada artículo + footer permanente + página `/divulgacion` (cumplimiento Amazon/FTC mantenido)

---

## 🚀 Siguientes pasos (priorizados)

### Ya / esta semana
1. **Validar el fix en GSC** — Páginas → "Duplicado, Google eligió canonical distinta" → **"Validar corrección"** *(2 min, pendiente de confirmar)*
2. **Confirmar Analytics** — Vercel → proyecto → Analytics → **Enable** *(1 min)*
3. **Comprar dominio** → `dailyworkgear.ca` (~$20 CAD; CIRA pide presencia canadiense — plan B `dailyworkgear.net` $13) → conectar en Vercel → actualizar `site.url` → nueva propiedad GSC **← el pendiente más importante**
4. **Posts para Facebook** — 2 listos para redactar (botas "deja de gastar $250" / loncheras "comida caliente sin microondas")
5. **Lanzar estrategia de grupos FB** (3 fases: reconocimiento → presencia 80/20 → posts de valor con formato historia+problema+solución)

### Próximas 2 semanas
6. **Artículo #4:** calcetines y plantillas térmicas 🧦 (el art. de invierno lo referencia 2x — demanda interna ya existe) o termos
7. Artículos #5–6: ropa térmica / guantes de invierno (cerrar el clúster de invierno antes de noviembre)

### Mes 2+
8. **PA-API 5.0** tras las 3 primeras ventas → imágenes y precios automáticos para todo el sitio
9. SiteStripe Image links (8 productos) como intermedio
10. Espejo EN de lo mejor, TikTok/Shorts, newsletter
11. Destapando el Arte (Fase 0): registro en `afiliados.amazon.com.mx` + links de libros/arte → asegura las 3 ventas en 180 días

---

## 📌 Decisiones tomadas
- Nicho > sitio general de deals (autoridad tópica)
- Presupuesto-first en el framing de artículos (los picks de Juan son gama accesible)
- Halloween descartado 2026 (posible junio 2027)
- Disclaimer: mínimo visible al final del artículo + footer (compromiso legal-estética)

## 🔧 Notas técnicas
- Marca/dominio/emails: **una sola línea** en `src/lib/site.config.ts`
- `next-mdx-remote` v6: requiere `blockJS: false` (props con arrays) — no revertir
- Amazon bloquea scraping → productos los elige Juan, no se fetchean
- Plantilla de artículo: copiar `content/es/botas-trabajo-invierno-canada.mdx` (la más completa: incluye `translationSlug`)
- **Regla:** siempre `npm run build` antes de declarar éxito

## 🔗 Links clave
- Sitio: <https://best-gears.vercel.app> · Repo: <https://github.com/Ace340/best-gears>
- Associates (amazon.ca): <https://associates.amazon.ca> · GSC: <https://search.google.com/search-console> · Vercel: <https://vercel.com>
