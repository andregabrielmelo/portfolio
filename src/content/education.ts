import type { Localized } from "@/i18n/config";

export const degree = {
    school: "Universidade do Vale do Itajaí (UNIVALI)",
    location: "Itajaí, SC",
    start: "2023-02",
    expectedEnd: "2027",
    gpa: { pt: "8,76", en: "8.76" } satisfies Localized,
};

/** Certifications and courses, each linking to its credential, in the resume's order. */
export const courses: { issuer: string; name: string; year: string; href: string }[] = [
    {
        issuer: "AWS",
        name: "AWS Academy Graduate — Cloud Foundations",
        year: "2026",
        href: "https://www.credly.com/badges/e21fe53a-5f3b-4397-a7f9-54e9b9cd3a68/public_url",
    },
    {
        issuer: "Red Hat",
        name: "OpenShift Administration I: Operating a Production Cluster",
        year: "2026",
        href: "https://www.credly.com/badges/8ca68ff2-da66-4dff-bac6-ea525a101348",
    },
    {
        issuer: "Red Hat",
        name: "OpenShift Development I: Introduction to Containers with Podman",
        year: "2026",
        href: "https://www.credly.com/badges/0773f2bd-6785-4827-99f0-ac16706db574",
    },
    {
        issuer: "Harvard",
        name: "CS50x",
        year: "2023",
        href: "https://certificates.cs50.io/ef77f1b2-c6a6-431d-8008-eef0cd2f61b6.pdf?size=letter",
    },
    {
        issuer: "Harvard",
        name: "CS50's Introduction to Programming with Python",
        year: "2025",
        href: "https://certificates.cs50.io/753d08db-bb61-4441-b306-27a42ab8a9ef.pdf?size=letter",
    },
    {
        issuer: "Harvard",
        name: "CS50's Introduction to Databases with SQL",
        year: "2024",
        href: "https://certificates.cs50.io/19202233-b0c8-49cb-afe7-6346db63fe3f.pdf?size=letter",
    },
    {
        issuer: "Harvard",
        name: "CS50's Introduction to Artificial Intelligence with Python",
        year: "2025",
        href: "https://certificates.cs50.io/96fdf811-b477-484c-9365-905582fdd2cb.pdf?size=letter",
    },
];

export const achievements: { name: Localized; year: string }[] = [
    {
        name: {
            pt: "AIMO — Olimpíada Internacional de Matemática da Ásia, em Taiwan",
            en: "AIMO — Asia International Mathematical Olympiad, in Taiwan",
        },
        year: "2019",
    },
    {
        name: { pt: "OBI — Olimpíada Brasileira de Informática", en: "OBI — Brazilian Olympiad in Informatics" },
        year: "2018, 2019",
    },
];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
    { name: { pt: "Português", en: "Portuguese" }, level: { pt: "nativo", en: "native" } },
    {
        name: { pt: "Inglês", en: "English" },
        level: { pt: "avançado (fala, leitura e escrita)", en: "advanced (speaking, reading and writing)" },
    },
];
