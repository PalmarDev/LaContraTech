import Image, { type ImageProps } from "next/image";
import { companyLogos, type CompanyLogoVariant } from "@/lib/branding";

type CompanyLogoProps = Pick<
  ImageProps,
  "className" | "sizes" | "priority"
> & {
  alt?: string;
  /** Use white on dark surfaces and dark on light surfaces. */
  variant?: CompanyLogoVariant;
  width?: number;
  height?: number;
};

export default function CompanyLogo({
  variant = "white",
  width,
  height,
  alt = "La Contra Tech, C.A.",
  className,
  sizes,
  priority = false,
}: CompanyLogoProps) {
  const artwork = companyLogos[variant];
  const imageWidth =
    width ?? (height ? Math.round(height * artwork.width / artwork.height) : 240);
  const imageHeight =
    height ?? Math.round(imageWidth * artwork.height / artwork.width);

  return (
    <Image
      src={artwork.src}
      width={imageWidth}
      height={imageHeight}
      alt={alt}
      sizes={sizes ?? `${imageWidth}px`}
      priority={priority}
      className={["company-logo", className].filter(Boolean).join(" ")}
    />
  );
}
