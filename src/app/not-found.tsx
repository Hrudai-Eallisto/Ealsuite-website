import SiteShell from "@/components/site/SiteShell";
import NotFoundView from "@/components/pages/NotFoundView";

// The site-wide 404 (out/404.html). Missing Arabic addresses get /ar/page-not-found/ instead.
export default function NotFound() {
  return (
    <SiteShell>
      <NotFoundView locale="en" />
    </SiteShell>
  );
}
