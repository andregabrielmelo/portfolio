import type { Locale } from "@/i18n/config";
import { localePath } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import NavLinks, { type NavItem } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";

export default function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    const items: NavItem[] = [
        { id: "experience", label: dict.nav.experience },
        { id: "projects", label: dict.nav.projects },
        { id: "skills", label: dict.nav.skills },
        { id: "education", label: dict.nav.education },
        { id: "hobbies", label: dict.nav.hobbies },
        { id: "contact", label: dict.nav.contact },
    ];

    return (
        <header className="sticky top-0 z-40 border-b border-transparent bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
            <div className="mx-auto flex h-16 max-w-4xl items-center gap-4 px-6 md:px-8">
                <a href={`${localePath[locale]}#about`} title={dict.nav.about} className="shrink-0">
                    <Logo className="w-6 text-foreground" />
                    <span className="sr-only">{dict.nav.about}</span>
                </a>
                <NavLinks
                    items={items}
                    label={dict.nav.label}
                    openLabel={dict.nav.openMenu}
                    closeLabel={dict.nav.closeMenu}
                />
                <div className="ml-auto flex items-center gap-1 lg:ml-0">
                    <LanguageSwitcher locale={locale} strings={dict.language} />
                    <ThemeToggle label={dict.theme.toggle} />
                </div>
            </div>
        </header>
    );
}
