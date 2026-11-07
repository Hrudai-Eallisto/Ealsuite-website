import Seo from "@/components/Seo";

const seo = {
  "title": "Confirmation - EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "✓ Meeting Scheduled Successfully"
    },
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
      "content": "article"
    },
    {
      "property": "og:title",
      "content": "Confirmation - EalSuite"
    },
    {
      "property": "og:description",
      "content": "✓ Meeting Scheduled Successfully"
    },
    {
      "property": "og:url",
      "content": "https://ealsuite.com/confirmation/"
    },
    {
      "property": "og:site_name",
      "content": "EalSuite"
    },
    {
      "property": "og:updated_time",
      "content": "2026-11-03T12:51:02+00:00"
    },
    {
      "property": "article:published_time",
      "content": "2026-05-30T11:48:20+00:00"
    },
    {
      "property": "article:modified_time",
      "content": "2026-11-03T12:51:02+00:00"
    },
    {
      "name": "twitter:card",
      "content": "summary_large_image"
    },
    {
      "name": "twitter:title",
      "content": "Confirmation - EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "✓ Meeting Scheduled Successfully"
    },
    {
      "name": "twitter:label1",
      "content": "Time to read"
    },
    {
      "name": "twitter:data1",
      "content": "Less than a minute"
    }
  ],
  "canonical": "https://ealsuite.com/confirmation/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\"},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/confirmation/#webpage\",\"url\":\"https://ealsuite.com/confirmation/\",\"name\":\"Confirmation - EalSuite\",\"datePublished\":\"2026-05-30T11:48:20+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"inLanguage\":\"en-US\"},{\"@type\":\"Person\",\"@id\":\"https://ealsuite.com/author/ealsuite_admin/\",\"name\":\"ealsuite_admin\",\"url\":\"https://ealsuite.com/author/ealsuite_admin/\",\"image\":{\"@type\":\"ImageObject\",\"@id\":\"https://secure.gravatar.com/avatar/de7a751287954ce1d5b42d395d80f0e4ca87e11a24bd5d98a91b263d79b854af?s=96&amp;d=mm&amp;r=g\",\"url\":\"https://secure.gravatar.com/avatar/de7a751287954ce1d5b42d395d80f0e4ca87e11a24bd5d98a91b263d79b854af?s=96&amp;d=mm&amp;r=g\",\"caption\":\"ealsuite_admin\",\"inLanguage\":\"en-US\"},\"sameAs\":[\"https://ealsuite.com\"],\"worksFor\":{\"@id\":\"https://ealsuite.com/#organization\"}},{\"@type\":\"Article\",\"headline\":\"Confirmation - EalSuite\",\"datePublished\":\"2026-05-30T11:48:20+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"author\":{\"@id\":\"https://ealsuite.com/author/ealsuite_admin/\",\"name\":\"ealsuite_admin\"},\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"description\":\"✓ Meeting Scheduled Successfully\",\"name\":\"Confirmation - EalSuite\",\"@id\":\"https://ealsuite.com/confirmation/#richSnippet\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/confirmation/#webpage\"},\"inLanguage\":\"en-US\",\"mainEntityOfPage\":{\"@id\":\"https://ealsuite.com/confirmation/#webpage\"}}]}"
} as const;

export default function Page() {
  return (
    <>
      <Seo {...seo} />
      <main id="wp--skip-link--target" className="wp-block-group site-main is-layout-flow wp-block-group-is-layout-flow">
        <div className="entry-content wp-block-post-content has-global-padding is-layout-constrained wp-block-post-content-is-layout-constrained">
          <div className="wp-block-group alignfull divi-section has-global-padding is-layout-constrained wp-block-group-is-layout-constrained" style={{ paddingTop: "81px", paddingBottom: "81px" }}>
            <h1 className="wp-block-heading">
              Confirmation
            </h1>
            <p className="wp-block-paragraph" style={{ lineHeight: "1.60" }}>
              ✓ Meeting Scheduled Successfully
            </p>
            <p className="wp-block-paragraph" style={{ lineHeight: "1.60" }}>
              Thank you for booking a meeting with EalSuite.
            </p>
            <p className="wp-block-paragraph" style={{ lineHeight: "1.60" }}>
              Our team has received your request and a calendar invitation has been sent to your email address.
            </p>
            <p className="wp-block-paragraph" style={{ lineHeight: "1.60" }}>
              What happens next?
              <br />
              {" • Check your email for meeting details"}
              <br />
              {" • Join the meeting at the scheduled time"}
              <br />
              {" • Contact us if you need to reschedule"}
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
