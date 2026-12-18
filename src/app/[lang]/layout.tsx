import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";

import "../globals.css";

import Footer from "@/app/components/Footer";
import Header from "@/app/components/Header";
import LanguageSuggestion from "@/app/components/LanguageSuggestion";
import { ThemeProvider } from "@/app/components/theme-provider";
import { profile, siteUrl } from "@/content/profile";
import { htmlLang, isLocale, localePath, locales, otherLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export function generateStaticParams() {
    return locales.map((lang) => ({ lang }));
}

// Only /pt and /en exist; src/proxy.ts maps the public URLs onto them.
export const dynamicParams = false;

const openGraphLocale = { pt: "pt_BR", en: "en_US" } as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const dict = getDictionary(lang);

    return {
        metadataBase: new URL(siteUrl),
        title: dict.meta.title,
        description: dict.meta.description,
        authors: [{ name: profile.name, url: siteUrl }],
        alternates: {
            canonical: localePath[lang],
            languages: {
                [htmlLang.pt]: localePath.pt,
                [htmlLang.en]: localePath.en,
                "x-default": localePath.pt,
            },
        },
        openGraph: {
            type: "website",
            url: localePath[lang],
            siteName: profile.name,
            title: dict.meta.title,
            description: dict.meta.description,
            locale: openGraphLocale[lang],
            alternateLocale: openGraphLocale[otherLocale[lang]],
        },
        twitter: {
            card: "summary_large_image",
            title: dict.meta.title,
            description: dict.meta.description,
        },
        icons: {
            icon: { url: "/favicon.svg", type: "image/svg+xml" },
            apple: [
                { url: "/apple-icon.png", type: "image/png" },
                { url: "/apple-icon-192x192.png", sizes: "192x192", type: "image/png" },
                { url: "/apple-icon-512x512.png", sizes: "512x512", type: "image/png" },
            ],
        },
    };
}

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}>) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const dict = getDictionary(lang);
    const other = otherLocale[lang];

    return (
        <html lang={htmlLang[lang]} className="overscroll-contain motion-safe:scroll-smooth" suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                    <a
                        href="#main"
                        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
                    >
                        {dict.skipToContent}
                    </a>
                    <Header locale={lang} dict={dict} />
                    <main id="main" className="mx-auto max-w-4xl px-6 md:px-8">
                        {children}
                    </main>
                    <Footer dict={dict} />
                    <LanguageSuggestion target={other} strings={getDictionary(other).language} />
                </ThemeProvider>
            </body>
        </html>
    );
}
