import type { Hobby, HobbyCategory } from "./types";

/** In the order the categories are shown. A category with no entries is left out. */
export const hobbyCategories: HobbyCategory[] = ["game", "anime", "manga", "book", "novel", "music"];

// Keep this short: up to six per category. Each needs a category and a title. One with a note in both
// languages gets a card, where a cover (in public/hobbies/), a link and a status are optional; the
// rest are a row of tags. For example:
//
// {
//     category: "manga",
//     title: "Solo Leveling",
//     note: { pt: "O que me fez começar a ler manhwas.", en: "What got me into manhwa." },
//     status: "favorite",
// },
export const hobbies: Hobby[] = [
    {
        category: "game",
        title: "Age of Empires II",
        note: {
            pt: "Estratégia em tempo real: economia, timing e decisões rápidas. Gosto da franquia toda, Age of Mythology incluído.",
            en: "Real-time strategy: economy, timing and quick decisions. I like the whole franchise, Age of Mythology included.",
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
    { category: "game", title: "Civilization" },
    { category: "game", title: "Slay the Spire" },
    { category: "game", title: "Hollow Knight" },
    { category: "game", title: "Elden Ring" },

    { category: "anime", title: "Code Geass" },
    { category: "anime", title: "86 Eighty-Six" },
    { category: "anime", title: "Vinland Saga" },
    { category: "anime", title: "Mob Psycho 100" },
    { category: "anime", title: "Hyouka" },

    { category: "manga", title: "Solo Leveling" },
    { category: "manga", title: "The Greatest Estate Developer" },
    { category: "manga", title: "Legend of the Northern Blade" },
    { category: "manga", title: "Call of the Night" },

    { category: "book", title: { pt: "Crime e Castigo — Dostoiévski", en: "Crime and Punishment — Dostoevsky" } },
    { category: "book", title: { pt: "E Não Sobrou Nenhum — Agatha Christie", en: "And Then There Were None — Agatha Christie" } },
    { category: "book", title: "Edgar Allan Poe" },
    { category: "book", title: "H. P. Lovecraft" },

    { category: "novel", title: "Lord of Mysteries" },
    { category: "novel", title: "Reverend Insanity" },
    { category: "novel", title: "The Second Coming of Gluttony" },
    { category: "novel", title: "I Became the Tyrant of a Defense Game" },

    { category: "music", title: "AC/DC — Back in Black" },
    { category: "music", title: "Arctic Monkeys — AM" },
    { category: "music", title: "Breaking Benjamin — Phobia" },
    { category: "music", title: "Linkin Park" },
    { category: "music", title: "Metallica" },
    { category: "music", title: "System of a Down" },
];
