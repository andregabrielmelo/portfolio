export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export function isLocale(value: string): value is Locale {
    return (locales as readonly string[]).includes(value);
}

/** Where each locale's page is served: Portuguese at the root, English under /en (see src/proxy.ts). */
export const localePath: Record<Locale, string> = { pt: "/", en: "/en" };

/** The value of <html lang> and of hreflang for each locale. */
export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };

export const otherLocale: Record<Locale, Locale> = { pt: "en", en: "pt" };

/** A text written in every locale. */
export type Localized = Record<Locale, string>;

/** Replaces each {name} in a dictionary string with its value. */
export function format(template: string, values: Record<string, string | number>): string {
    return template.replace(/\{(\w+)\}/g, (match, name: string) =>
        name in values ? String(values[name]) : match,
    );
}

const intlLocale: Record<Locale, string> = { pt: "pt-BR", en: "en-US" };

export function formatNumber(value: number, locale: Locale): string {
    return new Intl.NumberFormat(intlLocale[locale]).format(value);
}

/** "jan. de 2026" / "Jan 2026", from a "YYYY-MM" string. */
export function formatMonth(yearMonth: string, locale: Locale): string {
    const [year, month] = yearMonth.split("-").map(Number);
    return new Intl.DateTimeFormat(intlLocale[locale], { month: "short", year: "numeric", timeZone: "UTC" }).format(
        new Date(Date.UTC(year, month - 1, 1)),
    );
}
