"use client";

import { Languages } from "lucide-react";

import type { Locale } from "@/i18n/config";
import { htmlLang, localePath, otherLocale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

import { localeChoiceKey } from "./LanguageSuggestion";

/** A link to the other locale's page, keeping the section the visitor is on. */
export default function LanguageSwitcher({ locale, strings }: { locale: Locale; strings: Dictionary["language"] }) {
    const target = otherLocale[locale];

    return (
        <a
            href={localePath[target]}
            hrefLang={htmlLang[target]}
            lang={htmlLang[target]}
            title={strings.switchToLabel}
            onClick={(event) => {
                localStorage.setItem(localeChoiceKey, target);
                event.currentTarget.href = localePath[target] + window.location.hash;
            }}
            className="inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring"
        >
            <Languages className="size-4" aria-hidden />
            {strings.switchTo}
        </a>
    );
}
