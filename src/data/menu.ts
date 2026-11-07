// Main navigation. Edit labels / links here; the header renders from this list.
export type MenuLink = { label: string; href: string };
export type MenuGroup = { label: string; className?: string; children: (MenuLink | MenuGroup)[] };
export type MenuItem = MenuLink | MenuGroup;

export const isGroup = (item: MenuItem): item is MenuGroup => "children" in item;

export const mainMenu: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Features", href: "/features/" },
  {
    label: "Solutions",
    className: "mega-menu",
    children: [
      {
        label: "By Size",
        children: [
          { label: "Startups", href: "/erp-software-for-startups-in-uae/" },
          { label: "SMEs", href: "/erp-software-for-smes-in-uae/" },
          { label: "Medium Business", href: "/erp-software-for-medium-businesses-in-uae/" },
          { label: "Large Business", href: "/erp-software-for-large-businesses-in-uae/" },
        ],
      },
      {
        label: "By Industry",
        children: [
          { label: "Trading & Wholesale", href: "/trading-and-wholesale-distribution-erp-uae/" },
          { label: "Manufacturing", href: "/manufacturing-erp-uae/" },
          { label: "Professional Services", href: "/professional-services-erp-uae/" },
          { label: "Construction", href: "/construction-projects-erp-uae/" },
          { label: "Financial Services", href: "/erp-for-financial-services-uae/" },
          { label: "Retail", href: "/erp-for-retail-uae/" },
          { label: "SaaS & Subscription", href: "/saas-subscription-erp-uae/" },
        ],
      },
    ],
  },
  { label: "Contact", href: "/contact/" },
];
