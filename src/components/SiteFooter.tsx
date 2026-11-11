import SocialLinks from "./SocialLinks";

// Site footer (identical on every page).
export default function SiteFooter() {
  return (
    <footer className="site-footer wp-block-template-part">
      <div className="wp-block-group has-white-color has-dark-background-color has-text-color has-background has-link-color wp-elements-1 has-global-padding is-layout-constrained wp-container-core-group-is-layout-43e57764 wp-block-group-is-layout-constrained" style={{ paddingTop: "48px", paddingBottom: "32px" }}>
        <div className="wp-block-columns is-layout-flex wp-container-core-columns-is-layout-39e120b1 wp-block-columns-is-layout-flex">
          <div className="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
            <figure className="wp-block-image size-full is-resized">
              <a href="/">
                <img decoding="async" src="/images/ealsuite_log_white.webp" alt="EalSuite" style={{ width: "143px" }} width="143" height="24" loading="lazy" />
              </a>
            </figure>
            <p className="wp-block-paragraph">
              EalSuite, with its advanced technology, provides end-to-end ERP solutions in the UAE to automate, optimize, and transform your business operations.
            </p>
            <SocialLinks />
          </div>
          <div className="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
            <h4 className="wp-block-heading" style={{ fontWeight: "700" }}>
              Other Links
            </h4>
            <ul className="wp-block-list footer-links">
              <li>
                <a href="/">
                  Home
                </a>
              </li>
              <li>
                <a href="/about/">
                  About Us
                </a>
              </li>
              <li>
                <a href="/features/">
                  Features
                </a>
              </li>
            </ul>
            <h4 className="wp-block-heading" style={{ fontWeight: "700" }}>
              Legal
            </h4>
            <ul className="wp-block-list footer-links">
              <li>
                <a href="/privacy-policy/">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-of-service/">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/privacy-policy/#security">
                  Security
                </a>
              </li>
              <li>
                <a href="/support/">
                  Support
                </a>
              </li>
            </ul>
          </div>
          <div className="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
            <h4 className="wp-block-heading" style={{ fontWeight: "700" }}>
              Industries
            </h4>
            <ul className="wp-block-list footer-links">
              <li>
                <a href="/trading-and-wholesale-distribution-erp-uae/">
                  {"Trading & Wholesale"}
                </a>
              </li>
              <li>
                <a href="/construction-projects-erp-uae/">
                  {"Construction & Projects"}
                </a>
              </li>
              <li>
                <a href="/erp-for-financial-services-uae/">
                  Financial Services
                </a>
              </li>
              <li>
                <a href="/manufacturing-erp-uae/">
                  Manufacturing
                </a>
              </li>
              <li>
                <a href="/professional-services-erp-uae/">
                  Professional Services
                </a>
              </li>
              <li>
                <a href="/erp-for-retail-uae/">
                  Retail
                </a>
              </li>
              <li>
                <a href="/saas-subscription-erp-uae/">
                  {"SaaS & Subscription"}
                </a>
              </li>
            </ul>
          </div>
          <div className="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
            <h4 className="wp-block-heading" style={{ fontWeight: "700" }}>
              Company Info
            </h4>
            <p className="wp-block-paragraph" style={{ lineHeight: "1.4" }}>
              <strong>
                🇦🇪 UAE
              </strong>
              <br />
              Eallisto General Trading L.L.C
              <br />
              Y Z Building, Office -B-307, Al Goze Third, Dubai, United Arab Emirates
            </p>
            <p className="wp-block-paragraph" style={{ lineHeight: "1.4" }}>
              <strong>
                🇮🇳 India
              </strong>
              <br />
              Eallisto Informatics Pvt Ltd
              <br />
              Door No. 2610, 6th Floor, Tower 2, HiLITE Business Park, HiLITE City, NH 66 Bypass, Thondayad, Kozhikode, Kerala – 673014
            </p>
          </div>
        </div>
        <div className="wp-block-columns is-layout-flex wp-container-core-columns-is-layout-39e120b1 wp-block-columns-is-layout-flex">
          <div className="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
            <p className="has-small-font-size wp-block-paragraph">
              EalSuite. All rights reserved. © 2026
            </p>
          </div>
          <div className="wp-block-column is-layout-flow wp-block-column-is-layout-flow">
            <p className="has-text-align-right has-small-font-size wp-block-paragraph">
              {"Designed and Developed by "}
              <a href="https://thedarenetwork.com/" target="_blank" rel="noreferrer noopener">
                Dare Network
              </a>
            </p>
          </div>
        </div>
      </div>
      <a className="whatsapp-float" href="https://wa.me/917994331664" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16.04 3C8.86 3 3.04 8.82 3.04 16c0 2.29.6 4.53 1.74 6.5L3 29l6.7-1.75A12.94 12.94 0 0 0 16.04 29C23.22 29 29.04 23.18 29.04 16S23.22 3 16.04 3zm0 23.6c-2.03 0-4.01-.55-5.74-1.58l-.41-.24-3.98 1.04 1.06-3.88-.27-.4A10.56 10.56 0 0 1 5.44 16c0-5.85 4.75-10.6 10.6-10.6S26.64 10.15 26.64 16s-4.75 10.6-10.6 10.6zm5.81-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.56-1.57-.95-.84-1.59-1.88-1.77-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.07 1.3 3.28c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37z"></path>
        </svg>
      </a>
    </footer>
  );
}
