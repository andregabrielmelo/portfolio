import { profile } from "@/content/profile";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Footer({ dict }: { dict: Dictionary }) {
    return (
        <footer className="mx-auto mt-12 flex max-w-4xl flex-wrap items-center gap-x-4 gap-y-1 border-t px-6 py-8 text-sm text-muted-foreground md:px-8">
            <p>
                &#169; {new Date().getFullYear()} {profile.name}
            </p>
            <p>{dict.footer.builtWith}</p>
            <a
                href={profile.source}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-foreground sm:ml-auto"
            >
                {dict.footer.source}
            </a>
        </footer>
    );
}
