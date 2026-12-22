import { notFound } from "next/navigation";

import ContactSection from "@/app/components/sections/ContactSection";
import EducationSection from "@/app/components/sections/EducationSection";
import ExperienceSection from "@/app/components/sections/ExperienceSection";
import Hero from "@/app/components/sections/Hero";
import HobbiesSection from "@/app/components/sections/HobbiesSection";
import ProjectsSection from "@/app/components/sections/ProjectsSection";
import SkillsSection from "@/app/components/sections/SkillsSection";
import { profile, siteUrl } from "@/content/profile";
import { htmlLang, isLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getNuGetDownloads } from "@/lib/nuget";

// Re-render once a day, for the NuGet download counts.
export const revalidate = 86400;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
    const { lang } = await params;
    if (!isLocale(lang)) notFound();
    const dict = getDictionary(lang);
    const downloads = await getNuGetDownloads();

    // Structured data for search engines. The email and phone stay out of it: see contactParts.
    const person = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: profile.name,
        jobTitle: dict.hero.role,
        url: new URL(localePath[lang], siteUrl).toString(),
        address: { "@type": "PostalAddress", addressLocality: "Itajaí", addressRegion: "SC", addressCountry: "BR" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade do Vale do Itajaí" },
        knowsLanguage: [htmlLang.pt, htmlLang.en],
        sameAs: [profile.github, profile.linkedin],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
            />
            <Hero locale={lang} dict={dict} />
            <ExperienceSection locale={lang} dict={dict} />
            <ProjectsSection locale={lang} dict={dict} downloads={downloads} />
            <SkillsSection dict={dict} />
            <EducationSection locale={lang} dict={dict} />
            <HobbiesSection locale={lang} dict={dict} />
            <ContactSection locale={lang} dict={dict} />
        </>
    );
}
