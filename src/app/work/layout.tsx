import { pageMetadata } from "@/data/site";
import { workPage } from "@/data/work";

export async function generateMetadata() {
  return await pageMetadata({
    title: "Work & Demos",
    description: workPage.hero.lead,
    path: "/work"
  });
}

export default function WorkLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return children;
}
