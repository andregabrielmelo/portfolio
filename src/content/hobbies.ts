import type { Hobby, HobbyCategory } from "./types";

/** In the order the categories are shown. A category with no entries is left out. */
export const hobbyCategories: HobbyCategory[] = ["game", "book", "novel", "manga", "manhwa"];

// Add titles here. Each needs a category and its original title; a note in both languages, a cover
// (in public/hobbies/), a link and a status are optional. For example:
//
// {
//     category: "manhwa",
//     title: "Solo Leveling",
//     note: { pt: "O que me fez começar a ler manhwas.", en: "What got me into manhwa." },
//     status: "favorite",
// },
export const hobbies: Hobby[] = [
    {
        category: "game",
        title: "Age of Empires II",
        note: {
            pt: "Estratégia em tempo real: economia, timing e decisões rápidas.",
            en: "Real-time strategy: economy, timing and quick decisions.",
        },
        status: "favorite",
    },
    {
        category: "game",
        title: "Factorio",
        note: {
            pt: "Construir fábricas e otimizar gargalos — quase um trabalho de performance.",
            en: "Building factories and fixing bottlenecks — close to performance work.",
        },
        status: "favorite",
    },
];
