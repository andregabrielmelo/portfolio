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
    const [inView, setInView] = useState<ReadonlySet<Element>>(new Set());
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const sections = items
            .map((item) => document.getElementById(item.id))
            .filter((section): section is HTMLElement => section !== null);

        const track: IntersectionObserverCallback = (entries, observer) =>
            setInView((previous) => {
                const next = new Set(previous);
                for (const entry of entries) {
                    // Browsers disagree on whether isIntersecting accounts for the threshold, so compare it too.
                    const visible = entry.isIntersecting && entry.intersectionRatio >= observer.thresholds[0];
                    if (visible) next.add(entry.target);
                    else next.delete(entry.target);
                }
                return next;
            });

        // A section counts as in view while it crosses a band just below the header.
        const sectionObserver = new IntersectionObserver(track, { rootMargin: "-30% 0px -60% 0px" });
        sections.forEach((section) => sectionObserver.observe(section));

        // The page ends before the last section reaches that band, so the footer stands in for it.
        // Half of it is enough: content that grows while loading can leave a #contact link just short of the end.
        const footerObserver = new IntersectionObserver(track, { threshold: 0.5 });
        const footer = document.querySelector("body > footer");
        if (footer) footerObserver.observe(footer);

        return () => {
            sectionObserver.disconnect();
            footerObserver.disconnect();
            setInView(new Set());
        };
    }, [items]);

    const inViewIds = new Set([...inView].map((element) => element.id));
    const atPageEnd = [...inView].some((element) => element.tagName === "FOOTER");
    const active = atPageEnd ? items.at(-1)?.id : items.findLast((item) => inViewIds.has(item.id))?.id;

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
                        active === item.id ? "text-foreground underline underline-offset-4" : "text-muted-foreground",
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
