import NotFoundView from "@/components/pages/NotFoundView";

// English twin of /ar/page-not-found/, so the language switch on that page has somewhere to go.
// Not in the sitemap; search engines are told not to index it.
export default function Page() {
  return <NotFoundView locale="en" />;
}
