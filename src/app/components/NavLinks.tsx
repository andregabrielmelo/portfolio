"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { cn } from "@/app/lib/utils";

export type NavItem = { id: string; label: string };

/** The section anchors: inline on wide screens, a drop-down menu on narrow ones. Highlights the section in view. */
export default function NavLinks({
    items,
    label,
    openLabel,
    closeLabel,
}: {
    items: NavItem[];
    label: string;
    openLabel: string;
    closeLabel: string;
}) {
    const [active, setActive] = useState<string | null>(null);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const sections = items
            .map((item) => document.getElementById(item.id))
            .filter((section): section is HTMLElement => section !== null);

        // A section counts as in view while it crosses a band just below the header.
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActive(entry.target.id);
                }
            },
            { rootMargin: "-30% 0px -60% 0px" },
        );
        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, [items]);

    const links = (className: string, onClick?: () => void) =>
        items.map((item) => (
            <li key={item.id}>
                <a
                    href={`#${item.id}`}
                    onClick={onClick}
                    aria-current={active === item.id ? "location" : undefined}
                    className={cn(
                        className,
                        "transition-colors hover:text-foreground",
                        active === item.id ? "text-foreground" : "text-muted-foreground",
                    )}
                >
                    {item.label}
                </a>
            </li>
        ));

    return (
        <nav aria-label={label} className="order-last lg:order-none lg:ml-auto">
            <ul className="hidden items-center gap-5 text-sm lg:flex">{links("py-2")}</ul>

            <button
                type="button"
                className="inline-flex size-10 items-center justify-center rounded-md hover:bg-accent focus-visible:outline-2 focus-visible:outline-ring lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? closeLabel : openLabel}
                onClick={() => setOpen((value) => !value)}
            >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
            {open && (
                <ul
                    id="mobile-nav"
                    className="absolute inset-x-0 top-16 flex flex-col gap-1 border-b bg-background px-6 py-4 shadow-lg lg:hidden"
                >
                    {links("block py-2 text-base", () => setOpen(false))}
                </ul>
            )}
        </nav>
    );
}
