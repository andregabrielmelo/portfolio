import { BookImage, BookOpen, Gamepad2, ScrollText, Sparkles, type LucideIcon } from "lucide-react";
import Image from "next/image";

import Section from "@/app/components/Section";
import { hobbies, hobbyCategories } from "@/content/hobbies";
import type { Hobby, HobbyCategory } from "@/content/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const categoryIcon: Record<HobbyCategory, LucideIcon> = {
    game: Gamepad2,
    book: BookOpen,
    novel: ScrollText,
    manga: BookImage,
    manhwa: BookImage,
};

export default function HobbiesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    const categories = hobbyCategories
        .map((category) => ({ category, items: hobbies.filter((hobby) => hobby.category === category) }))
        .filter(({ items }) => items.length > 0);
    const listsReading = hobbies.some((hobby) => hobby.category !== "game");

    return (
        <Section id="hobbies" title={dict.hobbies.title}>
            <p className="max-w-2xl leading-relaxed">{dict.hobbies.intro}</p>
            {!listsReading && <p className="mt-2 max-w-2xl text-muted-foreground">{dict.hobbies.reading}</p>}

            <div className="mt-8 flex flex-col gap-8">
                {categories.map(({ category, items }) => {
                    const Icon = categoryIcon[category];
                    return (
                        <div key={category}>
                            <h3 className="mb-3 flex items-center gap-2 font-semibold">
                                <Icon className="size-4 text-muted-foreground" aria-hidden />
                                {dict.hobbies.categories[category]}
                            </h3>
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {items.map((hobby) => (
                                    <HobbyItem key={hobby.title} hobby={hobby} locale={locale} dict={dict} />
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
}

function HobbyItem({ hobby, locale, dict }: { hobby: Hobby; locale: Locale; dict: Dictionary }) {
    const title = hobby.link ? (
        <a href={hobby.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            {hobby.title}
        </a>
    ) : (
        hobby.title
    );

    return (
        <li className="flex gap-3 rounded-lg border p-3">
            {hobby.cover && (
                <Image
                    src={hobby.cover}
                    alt=""
                    width={48}
                    height={72}
                    className="h-18 w-12 shrink-0 rounded object-cover"
                />
            )}
            <div>
                <p className="flex flex-wrap items-center gap-2 font-medium">
                    {title}
                    {hobby.status && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 text-xs font-normal text-secondary-foreground">
                            {hobby.status === "favorite" && <Sparkles className="size-3" aria-hidden />}
                            {dict.hobbies.status[hobby.status]}
                        </span>
                    )}
                </p>
                {hobby.note && <p className="mt-1 text-sm text-muted-foreground">{hobby.note[locale]}</p>}
            </div>
        </li>
    );
}
