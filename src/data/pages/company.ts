// Company pages: About, Contact, Support, Blog, Confirmation.
// Copy comes from src/app/(legacy)/<page>/page.tsx. All `*Seo` blocks are verbatim.
import type { Item, Seo } from "./types";

type Hero = { eyebrow: string; title: string; lead: string };

// ─────────────────────────────── About ───────────────────────────────

export type TeamMember = { name: string; role: string; bio: string; image?: string };

export type AboutContent = {
  hero: Hero;
  story: string[];
  principles: Item[];
  team: TeamMember[];
  cta: { title: string; text: string };
};

export const aboutSeo: Seo = {
  "title": "About Us: Cloud ERP Software Company in the UAE | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "EalSuite builds cloud ERP software in the UAE, with an office in Dubai. One system unifies accounting, projects, inventory and HR with real-time tracking."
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
      "content": "About Us: Cloud ERP Software Company in the UAE | EalSuite"
    },
    {
      "property": "og:description",
      "content": "EalSuite builds cloud ERP software in the UAE, with an office in Dubai. One system unifies accounting, projects, inventory and HR with real-time tracking."
    },
    {
      "property": "og:url",
      "content": "https://ealsuite.com/about/"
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
      "property": "og:image",
      "content": "https://ealsuite.com/images/og/business-person-looking-finance-graphs-scaled.jpg"
    },
    {
      "property": "og:image:secure_url",
      "content": "https://ealsuite.com/images/og/business-person-looking-finance-graphs-scaled.jpg"
    },
    {
      "property": "og:image:width",
      "content": "1200"
    },
    {
      "property": "og:image:height",
      "content": "800"
    },
    {
      "property": "og:image:alt",
      "content": "About Us: Cloud ERP Software Company in the UAE"
    },
    {
      "property": "article:published_time",
      "content": "2025-02-20T05:18:18+00:00"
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
      "content": "About Us: Cloud ERP Software Company in the UAE | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "EalSuite builds cloud ERP software in the UAE, with an office in Dubai. One system unifies accounting, projects, inventory and HR with real-time tracking."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/business-person-looking-finance-graphs-scaled.jpg"
    },
    {
      "name": "twitter:label1",
      "content": "Time to read"
    },
    {
      "name": "twitter:data1",
      "content": "1 minute"
    }
  ],
  "canonical": "https://ealsuite.com/about/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"ImageObject\",\"@id\":\"/images/og/business-person-looking-finance-graphs-scaled.jpg\",\"url\":\"/images/og/business-person-looking-finance-graphs-scaled.jpg\",\"width\":\"1200\",\"height\":\"800\",\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/about/#webpage\",\"url\":\"https://ealsuite.com/about/\",\"name\":\"About Us: Cloud ERP Software Company in the UAE | EalSuite\",\"datePublished\":\"2025-02-20T05:18:18+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"primaryImageOfPage\":{\"@id\":\"/images/og/business-person-looking-finance-graphs-scaled.jpg\"},\"inLanguage\":\"en-US\",\"description\":\"EalSuite builds cloud ERP software in the UAE, with an office in Dubai. One system unifies accounting, projects, inventory and HR with real-time tracking.\"},{\"@type\":\"Article\",\"headline\":\"About Us: Cloud ERP Software Company in the UAE | EalSuite\",\"keywords\":\"ERP Solutions\",\"datePublished\":\"2025-02-20T05:18:18+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"author\":{\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\"},\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"description\":\"EalSuite builds cloud ERP software in the UAE, with an office in Dubai. One system unifies accounting, projects, inventory and HR with real-time tracking.\",\"name\":\"About Us: Cloud ERP Software Company in the UAE | EalSuite\",\"@id\":\"https://ealsuite.com/about/#richSnippet\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/about/#webpage\"},\"image\":{\"@id\":\"/images/og/business-person-looking-finance-graphs-scaled.jpg\"},\"inLanguage\":\"en-US\",\"mainEntityOfPage\":{\"@id\":\"https://ealsuite.com/about/#webpage\"}}]}"
};

export const aboutContent: AboutContent = {
  hero: {
    eyebrow: "About EalSuite",
    title: "Cloud ERP software built in the UAE",
    lead: "EalSuite is a cloud ERP for UAE businesses. It brings accounting, projects, inventory and HR into one system, so your teams can operate with clarity and control.",
  },
  story: [
    "EalSuite was founded to streamline how businesses operate. It pairs modern technology with intuitive design to help organisations improve efficiency, integrity and growth.",
    "Built in the UAE for modern enterprises, EalSuite unifies accounting and project management, with real-time financial tracking and collaboration across departments.",
  ],
  principles: [
    { title: "Usability", text: "A clear, intuitive interface that is easy to navigate." },
    { title: "Business automation", text: "Automate routine tasks to improve efficiency and reduce errors." },
    { title: "Real-time data", text: "Immediate access to accurate data for informed decisions." },
    { title: "Integration", text: "Connects with the tools your teams already use." },
  ],
  // Names, roles and bios verbatim from the old page.
  team: [
    {
      name: "Waseem Aslam",
      role: "CEO, Product Manager & Co-Founder",
      bio: "Waseem leads the vision and product direction of EalSuite, a trusted global business solution.",
      image: "/images/waseem.webp",
    },
    {
      name: "Shahad Bangla",
      role: "MD & Co-Founder",
      bio: "Shahad leads EalSuite’s financial growth, with a focus on sustainability and long-term success.",
      image: "/images/1.webp",
    },
    {
      name: "Ashhar Zubair",
      role: "Product Owner & Development Lead",
      bio: "Ashhar leads EalSuite’s product roadmap and development in line with evolving business needs.",
      image: "/images/ealuite-team.webp",
    },
    {
      name: "Varun Krishna",
      role: "Product & Operations Manager",
      bio: "Varun oversees project execution and day-to-day operations as EalSuite’s product scales.",
      image: "/images/varun.webp",
    },
    {
      name: "Sanjay JC",
      role: "Software Engineer",
      bio: "Sanjay builds and refines EalSuite’s core features and custom developments.",
      image: "/images/sanjay.webp",
    },
    {
      name: "Ramshad Rahman",
      role: "Senior Software Developer",
      bio: "Ramshad develops EalSuite’s ERP functionality, with a focus on robustness and consistency.",
      image: "/images/ramshad.webp",
    },
    {
      name: "Ramsankar",
      role: "Junior Software Engineer",
      bio: "Ramsankar supports EalSuite’s engineering team on new features and enhancements.",
      image: "/images/ramsankar.webp",
    },
    {
      name: "Anagha P",
      role: "Quality Assurance Specialist",
      bio: "Anagha safeguards the reliability and performance of EalSuite’s products through testing and continuous quality improvement.",
      // NOTE: the old page uses this file name for Anagha; check it is the right photo.
      image: "/images/ramshad-1.webp",
    },
  ],
  cta: {
    title: "See EalSuite in action",
    text: "Learn how EalSuite can streamline your business operations and accounting.",
  },
};

// ────────────────────────────── Contact ──────────────────────────────

export type ContactContent = {
  hero: Hero;
  /** The old contact page listed no emails or phones; these come from the old Support page. */
  emails: { label: string; email: string }[];
  phones: { label: string; phone: string }[];
};

export const contactSeo: Seo = {
  "title": "Contact Us and Book an ERP Demo in the UAE | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "Contact EalSuite to book a demo of our cloud ERP for UAE businesses. Discuss your sales, inventory, accounting, HR and VAT requirements and receive a quote."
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
      "content": "Contact Us and Book an ERP Demo in the UAE | EalSuite"
    },
    {
      "property": "og:description",
      "content": "Contact EalSuite to book a demo of our cloud ERP for UAE businesses. Discuss your sales, inventory, accounting, HR and VAT requirements and receive a quote."
    },
    {
      "property": "og:url",
      "content": "https://ealsuite.com/contact/"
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
      "property": "og:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:secure_url",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:width",
      "content": "1200"
    },
    {
      "property": "og:image:height",
      "content": "630"
    },
    {
      "property": "og:image:alt",
      "content": "Contact Us and Book an ERP Demo in the UAE"
    },
    {
      "property": "article:published_time",
      "content": "2025-05-02T20:49:10+00:00"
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
      "content": "Contact Us and Book an ERP Demo in the UAE | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "Contact EalSuite to book a demo of our cloud ERP for UAE businesses. Discuss your sales, inventory, accounting, HR and VAT requirements and receive a quote."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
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
  "canonical": "https://ealsuite.com/contact/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/contact/#webpage\",\"url\":\"https://ealsuite.com/contact/\",\"name\":\"Contact Us and Book an ERP Demo in the UAE | EalSuite\",\"datePublished\":\"2025-05-02T20:49:10+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"inLanguage\":\"en-US\",\"description\":\"Contact EalSuite to book a demo of our cloud ERP for UAE businesses. Discuss your sales, inventory, accounting, HR and VAT requirements and receive a quote.\"},{\"@type\":\"Article\",\"headline\":\"Contact Us and Book an ERP Demo in the UAE | EalSuite\",\"keywords\":\"Ealsuite\",\"datePublished\":\"2025-05-02T20:49:10+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"author\":{\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\"},\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"description\":\"Contact EalSuite to book a demo of our cloud ERP for UAE businesses. Discuss your sales, inventory, accounting, HR and VAT requirements and receive a quote.\",\"name\":\"Contact Us and Book an ERP Demo in the UAE | EalSuite\",\"@id\":\"https://ealsuite.com/contact/#richSnippet\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/contact/#webpage\"},\"inLanguage\":\"en-US\",\"mainEntityOfPage\":{\"@id\":\"https://ealsuite.com/contact/#webpage\"}}]}"
};

export const contactContent: ContactContent = {
  hero: {
    eyebrow: "Contact",
    title: "Book an EalSuite ERP demo",
    lead: "Book a session with our team to see how EalSuite, a cloud ERP for UAE businesses, fits your sales, inventory, accounting and VAT requirements.",
  },
  emails: [
    { label: "General enquiries", email: "info@ealsuite.com" },
    { label: "Support", email: "support@ealsuite.com" },
  ],
  phones: [], // none on the old site
};

// ────────────────────────────── Support ──────────────────────────────

export type SupportTopic = {
  id: string; // anchor
  title: string;
  /** When to use this topic. */
  intro: string;
  steps: string[];
  /** Extra advice shown after the steps. */
  note?: string;
};

export type SupportContent = {
  hero: Hero;
  contacts: { label: string; email: string }[];
  website: string;
  includeTitle: string;
  include: string[];
  doNotSend: string;
  topics: SupportTopic[];
  legal: { label: string; href: string }[];
  responseTimes: string;
  securityReminder: string;
};

export const supportSeo: Seo = {
  "title": "Customer Support and Help Centre for ERP Users | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "Get help with the EalSuite cloud ERP: signing in, user access, accounting, inventory, sales, reports and data import, or contact our support team."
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
      "content": "Customer Support and Help Centre for ERP Users | EalSuite"
    },
    {
      "property": "og:description",
      "content": "Get help with the EalSuite cloud ERP: signing in, user access, accounting, inventory, sales, reports and data import, or contact our support team."
    },
    {
      "property": "og:url",
      "content": "https://ealsuite.com/support/"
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
      "property": "og:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:secure_url",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:width",
      "content": "1200"
    },
    {
      "property": "og:image:height",
      "content": "630"
    },
    {
      "property": "og:image:alt",
      "content": "Customer Support and Help Centre for ERP Users"
    },
    {
      "property": "article:published_time",
      "content": "2026-07-08T10:36:28+00:00"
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
      "content": "Customer Support and Help Centre for ERP Users | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "Get help with the EalSuite cloud ERP: signing in, user access, accounting, inventory, sales, reports and data import, or contact our support team."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "name": "twitter:label1",
      "content": "Time to read"
    },
    {
      "name": "twitter:data1",
      "content": "3 minutes"
    }
  ],
  "canonical": "https://ealsuite.com/support/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/support/#webpage\",\"url\":\"https://ealsuite.com/support/\",\"name\":\"Customer Support and Help Centre for ERP Users | EalSuite\",\"datePublished\":\"2026-07-08T10:36:28+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"inLanguage\":\"en-US\",\"description\":\"Get help with the EalSuite cloud ERP: signing in, user access, accounting, inventory, sales, reports and data import, or contact our support team.\"},{\"@type\":\"Article\",\"headline\":\"Customer Support and Help Centre for ERP Users | EalSuite\",\"datePublished\":\"2026-07-08T10:36:28+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"author\":{\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\"},\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"description\":\"Get help with the EalSuite cloud ERP: signing in, user access, accounting, inventory, sales, reports and data import, or contact our support team.\",\"name\":\"Customer Support and Help Centre for ERP Users | EalSuite\",\"@id\":\"https://ealsuite.com/support/#richSnippet\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/support/#webpage\"},\"inLanguage\":\"en-US\",\"mainEntityOfPage\":{\"@id\":\"https://ealsuite.com/support/#webpage\"}}]}"
};

export const supportContent: SupportContent = {
  hero: {
    eyebrow: "Support",
    title: "EalSuite customer support",
    lead: "Find answers on signing in, user access, accounting, inventory, sales and reports in the EalSuite cloud ERP, or contact our support team for assistance.",
  },
  contacts: [
    { label: "Support", email: "support@ealsuite.com" },
    { label: "General enquiries", email: "info@ealsuite.com" },
  ],
  website: "https://ealsuite.com",
  includeTitle: "Information to include in your request",
  include: [
    "Your company name.",
    "Your registered email address.",
    "Your workspace or organization name (if applicable).",
    "The module where the issue occurred (Finance, Inventory, HR, CRM, etc.).",
    "A brief description of the issue.",
    "Steps to reproduce the issue, if possible.",
    "Screenshots or screen recordings that illustrate the problem.",
  ],
  doNotSend:
    "Do not send passwords, one-time passwords (OTPs), API secrets, payment credentials or other sensitive authentication details by email.",
  topics: [
    {
      id: "signing-in",
      title: "Signing in",
      intro: "If you cannot sign in:",
      steps: [
        "Confirm that you are using the correct email address.",
        "Confirm that your password is entered correctly.",
        "Use the password reset option if you have forgotten your password.",
        "Contact your organization’s administrator if your account has been disabled.",
        "Contact support if the issue persists.",
      ],
    },
    {
      id: "password-reset",
      title: "Password reset",
      intro: "If you cannot access your account after resetting your password:",
      steps: [
        "Check your inbox and spam folder for the reset email.",
        "Confirm that the reset link has not expired.",
        "Request a new password reset link if necessary.",
        "Contact support if you are still unable to sign in.",
      ],
    },
    {
      id: "access-permissions",
      title: "User access and permissions",
      intro:
        "Some features depend on the permissions assigned to your account. If you cannot view a page, perform an action or access a module:",
      steps: [
        "Confirm that you are signed in with the correct account.",
        "Ask your organization’s administrator to verify your assigned permissions.",
        "Contact support if the issue appears to be a system error.",
      ],
    },
    {
      id: "finance-accounting",
      title: "Finance and accounting",
      intro: "If financial records, invoices, journal entries or reports appear incorrect:",
      steps: [
        "Refresh the page and check the selected financial period.",
        "Confirm that all required transactions have been completed.",
        "Review any filters applied to reports.",
        "Contact support with the affected transaction details and screenshots.",
      ],
      note: "Always verify financial records before making business decisions.",
    },
    {
      id: "inventory",
      title: "Inventory management",
      intro: "If inventory quantities, stock movements or warehouse information appear incorrect:",
      steps: [
        "Refresh the inventory page.",
        "Confirm that recent stock transactions completed successfully.",
        "Check that the correct warehouse or location is selected.",
        "Contact support with the affected item code, warehouse and transaction details.",
      ],
    },
    {
      id: "sales-orders",
      title: "Sales and orders",
      intro: "If you have trouble creating, updating or tracking sales orders:",
      steps: [
        "Check that all mandatory fields are completed.",
        "Check the current order status.",
        "Confirm that the customer information is accurate.",
        "Contact support with the order number and details of the issue.",
      ],
    },
    {
      id: "procurement",
      title: "Procurement",
      intro: "If purchase orders or supplier information are not updating correctly:",
      steps: [
        "Refresh the page.",
        "Check the supplier information.",
        "Confirm that approval workflows have been completed where applicable.",
        "Contact support with the purchase order number and affected supplier details.",
      ],
    },
    {
      id: "reports-dashboards",
      title: "Reports and dashboards",
      intro: "If reports or dashboards do not show the expected information:",
      steps: [
        "Check the selected filters and date range.",
        "Refresh the report.",
        "Confirm that the required data has been entered into the system.",
        "Contact support with the report name and a screenshot of the issue.",
      ],
    },
    {
      id: "import-export",
      title: "Data import and export",
      intro: "If you have trouble importing or exporting data:",
      steps: [
        "Confirm that the file format is supported.",
        "Check that all required fields are included.",
        "Review any validation errors shown during the import.",
        "Contact support with the file used and any error messages received.",
      ],
    },
    {
      id: "performance",
      title: "Performance issues",
      intro: "If EalSuite is slow or unresponsive:",
      steps: [
        "Refresh your browser.",
        "Clear your browser cache if necessary.",
        "Confirm that your internet connection is stable.",
        "Use a supported browser with the latest updates.",
        "Contact support if the issue persists.",
      ],
    },
    {
      id: "notifications",
      title: "Notifications and emails",
      intro: "If you are not receiving expected email notifications:",
      steps: [
        "Check your spam or junk folder.",
        "Check that your email address is correct.",
        "Ask your administrator to confirm notification settings.",
        "Contact support if notifications continue to fail.",
      ],
    },
    {
      id: "signing-out",
      title: "Signing out",
      intro: "Use the Sign Out option at the end of each session, particularly on a shared or public computer.",
      steps: [],
      note: "If you believe your account has been accessed without authorization, change your password immediately and contact support.",
    },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms of Use", href: "/terms-of-service/" },
  ],
  responseTimes:
    "Our support team aims to respond promptly. Resolution times depend on the complexity of the issue and whether further information or verification is required.",
  securityReminder:
    "EalSuite will never ask you to share your password, OTP, API keys, authentication codes or other sensitive credentials by email. If you receive a suspicious message claiming to be from EalSuite, contact support@ealsuite.com before taking any action.",
};

// ──────────────────────────────── Blog ───────────────────────────────

export type BlogContent = {
  hero: Hero;
  /** Shown when there are no posts. */
  emptyMessage: string;
};

export const blogSeo: Seo = {
  "title": "ERP Blog: Guides and Product News for UAE Firms | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "Product news, guides and articles from the EalSuite team on cloud ERP, accounting, inventory and UAE VAT for small, medium and large businesses in the UAE."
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
      "content": "website"
    },
    {
      "property": "og:title",
      "content": "ERP Blog: Guides and Product News for UAE Firms | EalSuite"
    },
    {
      "property": "og:description",
      "content": "Product news, guides and articles from the EalSuite team on cloud ERP, accounting, inventory and UAE VAT for small, medium and large businesses in the UAE."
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
      "property": "og:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:secure_url",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:width",
      "content": "1200"
    },
    {
      "property": "og:image:height",
      "content": "630"
    },
    {
      "property": "og:image:alt",
      "content": "ERP Blog: Guides and Product News for UAE Firms"
    },
    {
      "name": "twitter:card",
      "content": "summary_large_image"
    },
    {
      "name": "twitter:title",
      "content": "ERP Blog: Guides and Product News for UAE Firms | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "Product news, guides and articles from the EalSuite team on cloud ERP, accounting, inventory and UAE VAT for small, medium and large businesses in the UAE."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    }
  ],
  "canonical": "https://ealsuite.com/blog/",
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"CollectionPage\",\"@id\":\"https://ealsuite.com/blog/#webpage\",\"url\":\"https://ealsuite.com/blog/\",\"name\":\"ERP Blog: Guides and Product News for UAE Firms | EalSuite\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"inLanguage\":\"en-US\",\"description\":\"Product news, guides and articles from the EalSuite team on cloud ERP, accounting, inventory and UAE VAT for small, medium and large businesses in the UAE.\"}]}"
};

// The old blog page was empty: its only content was the text "No posts yet."
// The hero below is new, minimal wording; no posts existed to migrate.
export const blogContent: BlogContent = {
  hero: {
    eyebrow: "Blog",
    title: "EalSuite blog: ERP guides and product news",
    lead: "Product news and articles from the EalSuite team on cloud ERP, accounting, inventory and UAE VAT for businesses in the UAE.",
  },
  emptyMessage: "No articles published yet.",
};

// ──────────────────────────── Confirmation ───────────────────────────

export type ConfirmationContent = {
  title: string;
  heading: string;
  lead: string;
  body: string;
  nextStepsTitle: string;
  nextSteps: string[];
};

export const confirmationSeo: Seo = {
  "title": "Your Demo Meeting Is Confirmed: Next Steps | EalSuite",
  "meta": [
    {
      "name": "description",
      "content": "Your meeting with EalSuite is confirmed. Check your inbox for the calendar invitation, join at the scheduled time, or contact us if you need to reschedule."
    },
    {
      "name": "robots",
      "content": "noindex, follow"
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
      "content": "Your Demo Meeting Is Confirmed: Next Steps | EalSuite"
    },
    {
      "property": "og:description",
      "content": "Your meeting with EalSuite is confirmed. Check your inbox for the calendar invitation, join at the scheduled time, or contact us if you need to reschedule."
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
      "property": "og:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:secure_url",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
    },
    {
      "property": "og:image:width",
      "content": "1200"
    },
    {
      "property": "og:image:height",
      "content": "630"
    },
    {
      "property": "og:image:alt",
      "content": "Your Demo Meeting Is Confirmed: Next Steps"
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
      "content": "Your Demo Meeting Is Confirmed: Next Steps | EalSuite"
    },
    {
      "name": "twitter:description",
      "content": "Your meeting with EalSuite is confirmed. Check your inbox for the calendar invitation, join at the scheduled time, or contact us if you need to reschedule."
    },
    {
      "name": "twitter:image",
      "content": "https://ealsuite.com/images/og/ealsuite-default.jpg"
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
  "schema": "{\"@context\":\"https://schema.org\",\"@graph\":[{\"@type\":\"Organization\",\"@id\":\"https://ealsuite.com/#organization\",\"name\":\"EalSuite\",\"url\":\"https://ealsuite.com\",\"logo\":{\"@type\":\"ImageObject\",\"@id\":\"https://ealsuite.com/#logo\",\"url\":\"https://ealsuite.com/images/Ealsuit-Logo.webp\",\"caption\":\"EalSuite\"},\"sameAs\":[\"https://www.linkedin.com/company/ealsuite\",\"https://www.instagram.com/ealsuite\",\"https://www.youtube.com/@ealsuite\",\"https://twitter.com/ealsuite\"]},{\"@type\":\"WebSite\",\"@id\":\"https://ealsuite.com/#website\",\"url\":\"https://ealsuite.com\",\"name\":\"EalSuite\",\"publisher\":{\"@id\":\"https://ealsuite.com/#organization\"},\"inLanguage\":\"en-US\"},{\"@type\":\"WebPage\",\"@id\":\"https://ealsuite.com/confirmation/#webpage\",\"url\":\"https://ealsuite.com/confirmation/\",\"name\":\"Your Demo Meeting Is Confirmed: Next Steps | EalSuite\",\"datePublished\":\"2026-05-30T11:48:20+00:00\",\"dateModified\":\"2026-11-03T12:51:02+00:00\",\"isPartOf\":{\"@id\":\"https://ealsuite.com/#website\"},\"inLanguage\":\"en-US\",\"description\":\"Your meeting with EalSuite is confirmed. Check your inbox for the calendar invitation, join at the scheduled time, or contact us if you need to reschedule.\"}]}"
};

export const confirmationContent: ConfirmationContent = {
  title: "Confirmation",
  heading: "Your meeting is confirmed",
  lead: "Thank you for scheduling a meeting with EalSuite.",
  body: "We have received your request and sent a calendar invitation to your email address.",
  nextStepsTitle: "Next steps",
  nextSteps: [
    "Review the meeting details in your inbox",
    "Join the meeting at the scheduled time",
    "Contact us to reschedule if required",
  ],
};

// ─────────────────────────── Page labels ───────────────────────────
/** Headings and button labels used on the company pages. */
export const companyLabels = {
  about: { contactUs: "Contact us", purpose: "Our purpose", principles: "Product principles", team: "Leadership and team", offices: "Our offices" },
  contact: { demoTitle: "Demo and pricing", demoText: "Select a time in the calendar. We will tailor a demonstration to your business and provide pricing for your team.", offices: "Our offices" },
  support: { docs: "Product documentation", releases: "Release notes", responseTimes: "Response times", topicsLabel: "Support topics", topics: "Topics", issues: "Common issues and resolutions", security: "Account security" },
  blog: { updatesNote: "For the latest product updates, consult the release notes or the documentation.", releases: "Release notes", docs: "Documentation" },
  confirmation: { home: "Return to home", features: "Explore features" },
};
