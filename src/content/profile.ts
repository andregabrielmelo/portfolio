import type { Locale } from "@/i18n/config";

export const siteUrl = "https://andremelo.me";

export const profile = {
    name: "André Melo",
    github: "https://github.com/andregabrielmelo",
    linkedin: "https://www.linkedin.com/in/andre-de-melo/",
    source: "https://github.com/andregabrielmelo/portfolio",
    /**
     * The one-page .NET resume in each locale, copied from github.com/andregabrielmelo/resume
     * (versions/dotnet/resume-dotnet-pt.pdf and resume-dotnet-en.pdf).
     */
    resume: { pt: "/curriculo.pdf", en: "/resume.pdf" } satisfies Record<Locale, string>,
};

/**
 * The email and phone in pieces, put together in the browser (components/ContactLinks.tsx), so that
 * scrapers reading the HTML for addresses and numbers don't find them whole.
 */
export const contactParts = {
    email: ["andregabrielmelo", "gmail.com"] as const,
    phone: { country: "55", area: "47", first: "99164", last: "0204" } as const,
};
