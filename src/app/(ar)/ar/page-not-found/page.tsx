import NotFoundView from "@/components/pages/NotFoundView";

// Arabic "page not found". The server shows it for missing addresses under /ar/ (public/ar/.htaccess).
export default function Page() {
  return <NotFoundView locale="ar" />;
}
