import Seo from "@/components/Seo";

const seo = {
  "title": "Blog - EalSuite",
  "meta": [
    {
      "name": "robots",
      "content": "index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
    },
    {
      "property": "og:locale",
      "content": "en_US"
    },
    {
      "property": "og:type",
      "content": "website"
    },
    {
      "property": "og:title",
      "content": "Blog - EalSuite"
    },
    {
      "property": "og:url",
      "content": "https://ealsuite.com/blog/"
    },
    {
      "property": "og:site_name",
      "content": "EalSuite"
    },
    {
      "name": "twitter:card",
      "content": "summary_large_image"
    },
    {
      "name": "twitter:title",
      "content": "Blog - EalSuite"
    }
  ],
  "canonical": "https://ealsuite.com/blog/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\"},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"CollectionPage\",\"@id\":\"https://ealsuite.com/blog/#webpage\",\"url\":\"https://ealsuite.com/blog/\",\"name\":\"Blog - EalSuite\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"inLanguage\":\"en-US\"}]}"
} as const;

export default function Page() {
  return (
    <>
      <Seo {...seo} />
      <main id="wp--skip-link--target" className="wp-block-group site-main has-global-padding is-layout-constrained wp-block-group-is-layout-constrained" style={{ paddingTop: "54px", paddingBottom: "81px" }}>
        <div className="wp-block-query is-layout-flow wp-block-query-is-layout-flow">
          <div className="wp-block-query-no-results">
            <p className="wp-block-paragraph">
              No posts yet.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
