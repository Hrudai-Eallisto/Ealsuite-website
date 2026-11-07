import Navigation from "./Navigation";
import StickyHeader from "./StickyHeader";

// Site header (identical on every page).
export default function SiteHeader() {
  return (
    <StickyHeader>
      <div className="wp-block-group has-white-background-color has-background has-global-padding is-layout-constrained wp-block-group-is-layout-constrained" style={{ paddingTop: "18px", paddingBottom: "18px" }}>
        <div className="wp-block-group is-content-justification-space-between is-nowrap is-layout-flex wp-container-core-group-is-layout-1567b4e4 wp-block-group-is-layout-flex">
          <figure className="wp-block-image size-full is-resized">
            <a href="/">
              <img decoding="async" src="/images/Ealsuit-Logo.webp" alt="EalSuite" style={{ width: "133px" }} width="1661" height="576" fetchPriority="high" />
            </a>
          </figure>
          <Navigation />
        </div>
      </div>
    </StickyHeader>
  );
}
