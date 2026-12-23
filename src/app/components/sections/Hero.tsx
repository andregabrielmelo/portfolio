import { BriefcaseBusiness, FileText, MapPin } from "lucide-react";

import { ContactButtons } from "@/app/components/ContactLinks";
import { Github } from "@/app/components/logos/Github";
import { Linkedin } from "@/app/components/logos/Linkedin";
import { buttonVariants } from "@/app/components/ui/button";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    const iconButton = buttonVariants({ variant: "outline", size: "icon" });

    return (
        <section id="about" aria-labelledby="about-title" className="scroll-mt-20 pb-12 pt-16 sm:pt-24">
            <h1 id="about-title" className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                {profile.name}
            </h1>
            <p className="mt-3 text-xl text-muted-foreground sm:text-2xl">{dict.hero.role}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-4" aria-hidden />
                {dict.hero.location}
            </p>
            <p className="mt-4 flex w-fit items-start gap-2 rounded-md bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground">
                <BriefcaseBusiness className="mt-0.5 size-4 shrink-0" aria-hidden />
                {dict.hero.openTo}
            </p>

            <div className="mt-8 flex max-w-2xl flex-col gap-4 leading-relaxed">
                <p>{dict.hero.summary}</p>
                <p className="text-muted-foreground">{dict.hero.journey}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
                <a
                    href={profile.resume[locale]}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={dict.hero.resumeLabel}
                    className={buttonVariants({ className: "font-semibold" })}
                >
                    <FileText />
                    {dict.hero.resume}
                </a>
                <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconButton}
                    title="GitHub"
                    aria-label="GitHub"
                >
                    <Github />
                </a>
                <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={iconButton}
                    title="LinkedIn"
                    aria-label="LinkedIn"
                >
                    <Linkedin />
                </a>
                <ContactButtons locale={locale} dict={dict} />
            </div>
        </section>
    );
}
