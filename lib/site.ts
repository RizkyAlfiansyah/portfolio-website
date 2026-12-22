export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://rencraft.tech");

export function languages(path = "") {
  const en = new URL(path || "/", siteUrl).href;
  return { en, id: new URL("/id" + path, siteUrl).href, "x-default": en };
}

export const ogLocale = { en: "en_US", id: "id_ID" };
