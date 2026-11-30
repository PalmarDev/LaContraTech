const defaultContact = "https://www.instagram.com/lacontratech.c.a/";

export const companyContact = {
  email: "palmardev.contact@gmail.com",
  emailHref: "mailto:palmardev.contact@gmail.com",
  phone: "+58 412 640 7010",
  phoneHref: "tel:+584126407010",
  instagram: "@lacontratech.c.a",
  instagramHref: defaultContact,
};

export const pendienteWebsite = "https://pendiente-web.vercel.app/";

function publicHttpsUrl(value: string, setting: string): URL {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`${setting} must be a valid public HTTPS URL.`);
  }
  const host = url.hostname.toLowerCase();
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.port ||
    !host.includes(".") ||
    /^[\d.]+$/.test(host) ||
    host.includes(":") ||
    /(^|\.)(localhost|local|internal|test|invalid)$/.test(host) ||
    /[\u0000-\u0020\u007f]/.test(value)
  ) {
    throw new Error(
      `${setting} must use HTTPS and a public hostname without credentials or a custom port.`,
    );
  }
  return url;
}

const contactUrl = publicHttpsUrl(
  process.env.CONTACT_URL?.trim() || defaultContact,
  "CONTACT_URL",
);
const whatsapp = ["wa.me", "api.whatsapp.com", "www.whatsapp.com"].includes(
  contactUrl.hostname,
);
const instagram = ["instagram.com", "www.instagram.com"].includes(
  contactUrl.hostname,
);

export const contact = {
  href: contactUrl.href,
  label: whatsapp
    ? "Escríbenos por WhatsApp"
    : instagram
      ? "Escríbenos por Instagram"
      : "Contactar a La Contra Tech",
  channel: whatsapp
    ? "WhatsApp corporativo"
    : contactUrl.href === defaultContact
      ? "@lacontratech.c.a"
      : "Contacto corporativo",
};

const configuredSite = process.env.SITE_URL?.trim();
const parsedSite = configuredSite
  ? publicHttpsUrl(configuredSite, "SITE_URL")
  : undefined;
if (
  parsedSite &&
  (parsedSite.pathname !== "/" || parsedSite.search || parsedSite.hash)
) {
  throw new Error(
    "SITE_URL must contain only the confirmed public origin, without a path, query or fragment.",
  );
}
export const siteUrl = parsedSite?.origin;
