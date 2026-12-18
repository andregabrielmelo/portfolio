import type { Localized } from "@/i18n/config";

export const degree = {
    school: "Universidade do Vale do Itajaí (UNIVALI)",
    location: "Itajaí, SC",
    start: "2023-02",
    expectedEnd: "2027",
    gpa: { pt: "8,69", en: "8.69" } satisfies Localized,
};

export const courses: { name: string; year: string; href: string }[] = [
    { name: "CS50x", year: "2023", href: "https://cs50.harvard.edu/x/" },
    { name: "CS50's Introduction to Programming with Python", year: "2024", href: "https://cs50.harvard.edu/python/" },
    { name: "CS50's Introduction to Databases with SQL", year: "2024", href: "https://cs50.harvard.edu/sql/" },
    {
        name: "CS50's Introduction to Artificial Intelligence with Python",
        year: "2025",
        href: "https://cs50.harvard.edu/ai/",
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
