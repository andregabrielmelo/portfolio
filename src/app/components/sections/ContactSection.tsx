import { ArrowUpRight } from "lucide-react";

import { ContactList } from "@/app/components/ContactLinks";
import Section from "@/app/components/Section";
import { profile } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function ContactSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    return (
        <Section id="contact" title={dict.contact.title}>
            <p className="mb-6 max-w-2xl leading-relaxed">{dict.contact.intro}</p>
            <ContactList locale={locale} dict={dict} />
            <ul className="mt-6 flex gap-5 text-sm">
                {[
                    { name: "LinkedIn", href: profile.linkedin },
                    { name: "GitHub", href: profile.github },
                ].map((link) => (
                    <li key={link.name}>
                        <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
                        >
                            {link.name}
                            <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                        </a>
                    </li>
                ))}
            </ul>
        </Section>
    );
}
