import { ImageResponse } from "next/og";

import { profile } from "@/content/profile";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const alt = profile.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
    return locales.map((lang) => ({ lang }));
}

// The preview shown when the page is shared, one per locale.
export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    const dict = getDictionary(isLocale(lang) ? lang : "pt");

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    padding: "80px",
                    background: "#18181b",
                    color: "#fafafa",
                }}
            >
                <div style={{ fontSize: 88, fontWeight: 800 }}>{profile.name}</div>
                <div style={{ fontSize: 48, color: "#a1a1aa", marginTop: 16 }}>{dict.hero.role}</div>
                <div style={{ fontSize: 36, color: "#a1a1aa", marginTop: 48 }}>
                    PHP · TypeScript · Angular · .NET
                </div>
                <div style={{ fontSize: 32, marginTop: "auto" }}>andremelo.me</div>
            </div>
        ),
        size,
    );
}
