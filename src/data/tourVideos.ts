// Videos on /product-tour/. Files: public/media/demos/<id>.mp4, <id>-poster.webp (1280px page poster) and <id>.jpg (1920px thumbnail for search); edit projects in design/demos-uae/.
// Arabic copy: src/data/ar/tourVideos.ts (same shape). The videos themselves are in English.
export type Chapter = { label: string; at: number };
export type TourVideo = {
  id: string;
  /** m:ss, shown on the page */
  length: string;
  /** ISO 8601 duration and upload date, for the VideoObject structured data */
  duration: string;
  uploaded: string;
  title: string;
  text: string;
  chapters?: Chapter[];
};

export const videoText = {
  overview: "Overview",
  walkthrough: { eyebrow: "Walkthrough", title: "From first customer to VAT return" },
  workflows: { eyebrow: "Workflows", title: "Everyday work, end to end" },
  chapters: "Chapters",
  screens: { eyebrow: "Screens", title: "The screens you will use every day" },
  langNote: "",
};

export const tourVideos: { overview: TourVideo; walkthrough: TourVideo; workflows: TourVideo[] } = {
  overview: {
    id: "intro-tour", length: "1:14", duration: "PT1M14S", uploaded: "2026-11-25",
    title: "EalSuite at a glance",
    text: "Sales, purchasing, stock, VAT and finance in one cloud system, built for how UAE businesses work.",
  },
  walkthrough: {
    id: "full-walkthrough", length: "3:54", duration: "PT3M54S", uploaded: "2026-11-26",
    title: "From first customer to VAT return",
    text: "A new customer and product, a quote turned into a paid invoice, a reorder, and the reports it all feeds.",
    chapters: [
      { label: "Dashboard", at: 3 },
      { label: "New customer", at: 19.1 },
      { label: "New product and opening stock", at: 54.2 },
      { label: "Quote to tax invoice", at: 84.8 },
      { label: "Payment received", at: 141.6 },
      { label: "Purchase order", at: 163.6 },
      { label: "Stock by warehouse", at: 192.9 },
      { label: "VAT 201 return", at: 205.8 },
      { label: "Profit and loss, balance sheet", at: 215.7 },
    ],
  },
  workflows: [
    { id: "quote-to-cash", length: "2:03", duration: "PT2M3S", uploaded: "2026-11-25", title: "Quote to cash",
      text: "Quote, sales order, delivery and tax invoice, settled by post-dated cheque." },
    { id: "purchase-to-pay", length: "1:26", duration: "PT1M26S", uploaded: "2026-11-25", title: "Purchase to pay",
      text: "Purchase order, goods receipt and supplier bill, paid by bank transfer." },
    { id: "lead-to-customer", length: "1:27", duration: "PT1M27S", uploaded: "2026-11-25", title: "Lead to customer",
      text: "A new lead, a site visit and a quote, converted into a customer." },
  ],
};

/** VideoObject nodes for the tour page's structured data. */
export function videoSchema(pageUrl: string) {
  const v = tourVideos;
  return [v.overview, v.walkthrough, ...v.workflows].map((x) => ({
    "@type": "VideoObject",
    "@id": `${pageUrl}#${x.id}`,
    name: x.title,
    description: x.text,
    thumbnailUrl: `https://ealsuite.com/media/demos/${x.id}.jpg`,
    contentUrl: `https://ealsuite.com/media/demos/${x.id}.mp4`,
    uploadDate: x.uploaded,
    duration: x.duration,
    inLanguage: "en",
    publisher: { "@id": "https://ealsuite.com/#organization" },
  }));
}
