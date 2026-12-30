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
  {
    name: "Go-To-Market & Commercial Launch Strategy",
    href: "/services#capability-01"
  },
  {
    name: "Search, Content & AI Visibility",
    href: "/services#capability-02"
  },
  {
    name: "Attribution & Commercial Performance",
    href: "/services#capability-03"
  },
  {
    name: "Differentiated Campaigns",
    href: "/services#capability-04"
  },
  {
    name: "Founder-Led Organic, PR & Earned Trust",
    href: "/services#capability-05"
  }
] as const;

export const navCta = { label: "Book a Private Demo", to: "/demo" };
