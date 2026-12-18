import { en } from "@/i18n/dictionaries/en";
import { pt } from "@/i18n/dictionaries/pt";
import { localePath } from "@/i18n/config";

// not-found doesn't receive the locale, so it speaks both languages.
export default function NotFound() {
    return (
        <section className="flex min-h-[50vh] flex-col items-center justify-center gap-4 py-16 text-center">
            <p className="font-mono text-5xl font-bold">404</p>
            <h1 className="text-xl font-semibold">
                {pt.notFound.title} <span className="text-muted-foreground">· {en.notFound.title}</span>
            </h1>
            <p className="flex gap-4">
                <a className="underline underline-offset-4" href={localePath.pt}>
                    {pt.notFound.back}
                </a>
                <a className="underline underline-offset-4" href={localePath.en} lang="en">
                    {en.notFound.back}
                </a>
            </p>
        </section>
    );
}
