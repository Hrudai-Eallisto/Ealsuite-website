import Seo from "@/components/Seo";

const seo = {
  "title": "Page Not Found - EalSuite",
  "meta": [
    {
      "name": "robots",
      "content": "follow, noindex"
    },
    {
      "property": "og:locale",
      "content": "en_US"
    },
    {
      "property": "og:type",
      "content": "article"
    },
    {
      "property": "og:title",
      "content": "Page Not Found - EalSuite"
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
      "content": "Page Not Found - EalSuite"
    }
  ],
  "canonical": null,
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\"},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"#webpage\",\"url\":\"\",\"name\":\"Page Not Found - EalSuite\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"inLanguage\":\"en-US\"}]}"
} as const;

export default function NotFound() {
  return (
    <>
      <Seo {...seo} />
      <main id="wp--skip-link--target" className="wp-block-group site-main has-global-padding is-layout-constrained wp-container-core-group-is-layout-23f060ba wp-block-group-is-layout-constrained" style={{ paddingTop: "120px", paddingBottom: "120px" }}>
        <h1 className="wp-block-heading has-text-align-center">
          Page not found
        </h1>
        <p className="has-text-align-center wp-block-paragraph">
          The page you are looking for doesn’t exist or has moved.
        </p>
        <div className="wp-block-buttons is-content-justification-center is-layout-flex wp-container-core-buttons-is-layout-36078703 wp-block-buttons-is-layout-flex">
          <div className="wp-block-button">
            <a className="wp-block-button__link wp-element-button" href="/">
              Back to home
            </a>
          </div>
        </div>
      </main>
    </>
  );
}
