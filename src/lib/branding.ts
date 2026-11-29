/** Official owner-supplied artwork. See public/branding/README.md for provenance. */
export const companyLogos = {
  white: {
    src: "/branding/la-contra-tech-white.png",
    width: 1126,
    height: 319,
  },
  dark: {
    src: "/branding/la-contra-tech-dark.png",
    width: 1057,
    height: 296,
  },
} as const;

export type CompanyLogoVariant = keyof typeof companyLogos;
