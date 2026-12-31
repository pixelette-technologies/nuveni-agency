import { siteConfig } from "@/config/site";

type BrandLogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

export default function BrandLogo({
  variant = "header",
  className
}: BrandLogoProps) {
  const src =
    variant === "footer" ? "/nuveni-agency-inverse.svg" : "/nuveni-agency.svg";

  return (
    <img
      src={src}
      alt={siteConfig.agencyName}
      className={className}
      width={233}
      height={57}
    />
  );
}
