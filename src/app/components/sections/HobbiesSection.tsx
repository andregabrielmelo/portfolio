import { BookImage, BookOpen, Gamepad2, Music, ScrollText, Sparkles, Tv, type LucideIcon } from "lucide-react";
import Image from "next/image";

import Section from "@/app/components/Section";
import { hobbies, hobbyCategories } from "@/content/hobbies";
import type { Hobby, HobbyCategory } from "@/content/types";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const categoryIcon: Record<HobbyCategory, LucideIcon> = {
    game: Gamepad2,
    anime: Tv,
    manga: BookImage,
    book: BookOpen,
    novel: ScrollText,
    music: Music,
};

export default function HobbiesSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    const categories = hobbyCategories
        .map((category) => ({ category, items: hobbies.filter((hobby) => hobby.category === category) }))
        .filter(({ items }) => items.length > 0);

    return (
        <Section id="hobbies" title={dict.hobbies.title}>
            <p className="max-w-2xl leading-relaxed">{dict.hobbies.intro}</p>

            <div className="mt-8 flex flex-col gap-8">
                {categories.map(({ category, items }) => {
                    const Icon = categoryIcon[category];
                    const cards = items.filter((hobby) => hobby.note);
                    const tags = items.filter((hobby) => !hobby.note);
                    return (
                        <div key={category}>
                            <h3 className="mb-3 flex items-center gap-2 font-semibold">
                                <Icon className="size-4 text-muted-foreground" aria-hidden />
                                {dict.hobbies.categories[category]}
                            </h3>
                            {cards.length > 0 && (
                                <ul className="mb-3 grid gap-3 sm:grid-cols-2">
                                    {cards.map((hobby) => (
                                        <HobbyItem
                                            key={hobbyTitle(hobby, locale)}
                                            hobby={hobby}
                                            locale={locale}
                                            dict={dict}
                                        />
                                    ))}
                                </ul>
                            )}
                            <ul className="flex flex-wrap gap-2">
                                {tags.map((hobby) => (
                                    <li
                                        key={hobbyTitle(hobby, locale)}
                                        className="rounded-md bg-secondary px-2.5 py-1 text-sm text-secondary-foreground"
                                    >
                                        {hobbyTitle(hobby, locale)}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
}

function hobbyTitle(hobby: Hobby, locale: Locale) {
    return typeof hobby.title === "string" ? hobby.title : hobby.title[locale];
}

function HobbyItem({ hobby, locale, dict }: { hobby: Hobby; locale: Locale; dict: Dictionary }) {
    const title = hobby.link ? (
        <a href={hobby.link} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:underline">
            {hobbyTitle(hobby, locale)}
        </a>
    ) : (
        hobbyTitle(hobby, locale)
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
