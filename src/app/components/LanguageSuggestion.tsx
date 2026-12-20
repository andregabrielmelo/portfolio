"use client";

import { X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

import type { Locale } from "@/i18n/config";
import { htmlLang, localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

/** localStorage key holding the locale the visitor picked, after which they're never asked again. */
export const localeChoiceKey = "locale-choice";

const subscribe = () => () => {};

/**
 * Offers the other locale's page to a visitor whose browser prefers it, instead of redirecting them.
 * `strings` are the target locale's, so the offer is written in the language it offers.
 */
export default function LanguageSuggestion({ target, strings }: { target: Locale; strings: Dictionary["language"] }) {
    const prefersTarget = useSyncExternalStore(
        subscribe,
        () => {
            if (localStorage.getItem(localeChoiceKey)) return false;
            const preferred = (navigator.languages[0] ?? navigator.language).toLowerCase();
            return target === "pt" ? preferred.startsWith("pt") : !preferred.startsWith("pt");
        },
        () => false,
    );
    const [dismissed, setDismissed] = useState(false);

    if (!prefersTarget || dismissed) return null;

    function dismiss() {
        // Staying is a choice too: remember the page the visitor is on.
        localStorage.setItem(localeChoiceKey, target === "pt" ? "en" : "pt");
        setDismissed(true);
    }

    return (
        <div
            role="region"
            aria-label={strings.suggestionAction}
            lang={htmlLang[target]}
            className="fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-md items-center gap-3 rounded-lg border bg-background p-4 text-sm shadow-lg"
        >
            <p className="flex-1">{strings.suggestion}</p>
            <a
                href={localePath[target]}
                hrefLang={htmlLang[target]}
                onClick={(event) => {
                    localStorage.setItem(localeChoiceKey, target);
                    event.currentTarget.href = localePath[target] + window.location.hash;
                }}
                className="rounded-md bg-primary px-3 py-2 font-medium text-primary-foreground hover:bg-primary/90"
            >
                {strings.suggestionAction}
            </a>
            <button
                type="button"
                onClick={dismiss}
                aria-label={strings.dismiss}
                className="rounded-md p-2 hover:bg-accent"
            >
                <X className="size-4" />
            </button>
        </div>
    );
}
