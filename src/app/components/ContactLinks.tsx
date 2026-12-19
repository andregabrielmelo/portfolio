"use client";

import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

import { buttonVariants } from "@/app/components/ui/button";
import { cn } from "@/app/lib/utils";
import { contactParts } from "@/content/profile";
import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

const subscribe = () => () => {};

/** The email and phone, put together only in the browser (see contactParts). Null while rendering on the server. */
function useContact(locale: Locale) {
    const inBrowser = useSyncExternalStore(
        subscribe,
        () => true,
        () => false,
    );
    if (!inBrowser) return null;

    const { country, area, first, last } = contactParts.phone;
    const email = contactParts.email.join("@");
    const digits = `${country}${area}${first}${last}`;
    return {
        email,
        mailto: `mailto:${email}`,
        phone: locale === "pt" ? `(${area}) ${first}-${last}` : `+${country} ${area} ${first}-${last}`,
        tel: `tel:+${digits}`,
        whatsapp: `https://wa.me/${digits}`,
    };
}

/** Icon buttons for email and WhatsApp, for the top of the page. */
export function ContactButtons({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    const contact = useContact(locale);
    const className = buttonVariants({ variant: "outline", size: "icon" });

    return (
        <>
            <a href={contact?.mailto} className={className} title={dict.contact.email} aria-label={dict.contact.email}>
                <Mail />
            </a>
            <a
                href={contact?.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={className}
                title={dict.contact.whatsapp}
                aria-label={dict.contact.whatsapp}
            >
                <MessageCircle />
            </a>
        </>
    );
}

/** Email, phone and WhatsApp written out, each with a copy button, for the contact section. */
export function ContactList({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    const contact = useContact(locale);
    const placeholder = <span className="inline-block h-4 w-40 animate-pulse rounded bg-muted" aria-hidden />;

    const rows = [
        { label: dict.contact.email, icon: Mail, href: contact?.mailto, text: contact?.email, copy: contact?.email },
        { label: dict.contact.phone, icon: Phone, href: contact?.tel, text: contact?.phone, copy: contact?.phone },
        {
            label: dict.contact.whatsapp,
            icon: MessageCircle,
            href: contact?.whatsapp,
            text: contact?.phone,
            external: true,
        },
    ];

    return (
        <ul className="flex flex-col gap-3">
            {rows.map(({ label, icon: Icon, href, text, copy, external }) => (
                <li key={label} className="flex flex-wrap items-center gap-3">
                    <Icon className="size-5 text-muted-foreground" aria-hidden />
                    <span className="w-20 text-sm text-muted-foreground">{label}</span>
                    {text ? (
                        <a
                            href={href}
                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="font-medium underline-offset-4 hover:underline"
                        >
                            {text}
                        </a>
                    ) : (
                        placeholder
                    )}
                    {copy && <CopyButton value={copy} label={format(dict.contact.copy, { what: label.toLowerCase() })} copied={dict.contact.copied} />}
                </li>
            ))}
        </ul>
    );
}

function CopyButton({ value, label, copied }: { value: string; label: string; copied: string }) {
    const [done, setDone] = useState(false);

    async function copy() {
        await navigator.clipboard.writeText(value);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
    }

    return (
        <button
            type="button"
            onClick={copy}
            title={done ? copied : label}
            aria-label={done ? copied : label}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "size-8")}
        >
            {done ? <Check className="text-green-600 dark:text-green-400" /> : <Copy />}
            <span aria-live="polite" className="sr-only">
                {done ? copied : ""}
            </span>
        </button>
    );
}
