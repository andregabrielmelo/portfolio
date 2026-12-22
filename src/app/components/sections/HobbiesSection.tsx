import { BookImage, BookOpen, ChevronDown, Gamepad2, Music, ScrollText, Sparkles, Tv, type LucideIcon } from "lucide-react";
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

/** How many of a category show, cards included, before it is expanded. */
const maxVisible = 10;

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
                    const sortedTags = [
                        ...tags.filter((hobby) => hobby.status === "favorite"),
                        ...tags.filter((hobby) => hobby.status !== "favorite"),
                    ];
                    const visibleCount = Math.max(maxVisible - cards.length, 0);
                    const visibleTags = sortedTags.slice(0, visibleCount);
                    const hiddenTags = sortedTags.slice(visibleCount);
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
                            <HobbyTags hobbies={visibleTags} locale={locale} dict={dict} />
                            {hiddenTags.length > 0 && (
                                <details className="group mt-3">
                                    <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 rounded-md border px-2.5 py-1 text-sm font-medium transition-colors hover:bg-secondary [&::-webkit-details-marker]:hidden">
                                        <span className="group-open:hidden">
                                            {dict.hobbies.showMore.replace("{count}", String(hiddenTags.length))}
                                        </span>
                                        <span className="hidden group-open:inline">{dict.hobbies.showLess}</span>
                                        <ChevronDown
                                            className="size-4 transition-transform group-open:rotate-180"
                                            aria-hidden
                                        />
                                    </summary>
                                    <div className="mt-3">
                                        <HobbyTags hobbies={hiddenTags} locale={locale} dict={dict} />
                                    </div>
                                </details>
                            )}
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

function HobbyTags({ hobbies, locale, dict }: { hobbies: Hobby[]; locale: Locale; dict: Dictionary }) {
    if (hobbies.length === 0) return null;

    return (
        <ul className="flex flex-wrap gap-2">
            {hobbies.map((hobby) => (
                <li
                    key={hobbyTitle(hobby, locale)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1 text-sm text-secondary-foreground"
                >
                    {hobby.status === "favorite" && <Sparkles className="size-3 shrink-0" aria-hidden />}
                    {hobbyTitle(hobby, locale)}
                    {hobby.status && <span className="sr-only"> ({dict.hobbies.status[hobby.status]})</span>}
                </li>
            ))}
        </ul>
    );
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
