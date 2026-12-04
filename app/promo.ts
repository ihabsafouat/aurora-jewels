// ── Aurora sale banner ────────────────────────────────────────────────
// One place to control the promo bar at the top of the whole site.
// Match the headline to your Instagram campaign so the site and IG look the same.
//   active   : true shows the bar, false hides it (back to the delivery line)
//   endsAt   : countdown end, local time ("" = no countdown). ISO: YYYY-MM-DDTHH:mm:ss
//   href     : where the bar links to
//   headline : the big line, per language
export const promo = {
  active: true,
  endsAt: "2026-12-14T23:59:59",
  href: "/collection",
  headline: {
    fr: "Déstockage de fin d’année · bijoux dès 39 DH",
    ar: "تخفيضات نهاية السنة · مجوهرات ابتداءً من 39 درهم",
    en: "Year-end sale · jewelry from 39 DH",
  } as Record<string, string>,
};
