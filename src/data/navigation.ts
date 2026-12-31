export interface NavItem {
  href: string;
  title: string;
}

export const primaryNav: NavItem[] = [
  { href: "/services", title: "Services" },
  { href: "/work", title: "Work & Demos" },
  { href: "/sectors", title: "Sectors" },
  { href: "/about", title: "About" },
  { href: "/contact", title: "Contact" }
];

export const footerCapabilityGroups = [
  { name: "Brand and Strategy", href: "/services#capability-01" },
  { name: "Creative and Campaigns", href: "/services#capability-02" },
  { name: "Communications and Engagement", href: "/services#capability-03" },
  { name: "Digital Visibility and Growth", href: "/services#capability-04" },
  { name: "Measurement and Insight", href: "/services#capability-05" }
] as const;

export const navCta = { label: "Discuss Your Project", to: "/contact" };
