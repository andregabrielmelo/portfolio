import type { MetadataRoute } from "next";

import { siteUrl } from "@/content/profile";
import { htmlLang, localePath, locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
    const languages = Object.fromEntries(
        locales.map((locale) => [htmlLang[locale], new URL(localePath[locale], siteUrl).toString()]),
    );

    return locales.map((locale) => ({
        url: new URL(localePath[locale], siteUrl).toString(),
        changeFrequency: "monthly",
        priority: locale === "pt" ? 1 : 0.9,
        alternates: { languages },
    }));
}
