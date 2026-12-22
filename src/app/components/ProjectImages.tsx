"use client";

import { X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

import { cn } from "@/app/lib/utils";
import type { ProjectImage } from "@/content/types";
import type { Locale } from "@/i18n/config";

type Labels = { enlarge: string; close: string };

/**
 * A project's screenshots, two per row, with the first across the whole row when their number is odd.
 * Each opens whole in a dialog.
 * An image with a dark variant follows the site's theme.
 */
export default function ProjectImages({
    images,
    locale,
    labels,
}: {
    images: ProjectImage[];
    locale: Locale;
    labels: Labels;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [open, setOpen] = useState<ProjectImage | null>(null);

    const isWide = (index: number) => index === 0 && images.length % 2 === 1;

    function show(image: ProjectImage) {
        setOpen(image);
        dialog.current?.showModal();
    }

    return (
        <>
            <ul className="mt-5 grid grid-cols-2 gap-3">
                {images.map((image, index) => (
                    <li key={image.src} className={cn(isWide(index) && "col-span-2")}>
                        <button
                            type="button"
                            onClick={() => show(image)}
                            aria-label={`${labels.enlarge}: ${image.alt[locale]}`}
                            className="block w-full cursor-zoom-in overflow-hidden rounded-lg border bg-secondary/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                            <ThemedImage
                                image={image}
                                alt=""
                                sizes={isWide(index) ? "(min-width: 768px) 720px, 100vw" : "(min-width: 768px) 360px, 50vw"}
                                className="aspect-video w-full object-cover object-top"
                            />
                        </button>
                    </li>
                ))}
            </ul>

            <dialog
                ref={dialog}
                aria-label={open?.alt[locale]}
                onClose={() => setOpen(null)}
                // Only the backdrop and the space around the image are the dialog itself.
                onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
                className="m-auto max-h-[95dvh] max-w-[95vw] overflow-visible bg-transparent p-0 backdrop:bg-black/80"
            >
                {open && (
                    <>
                        <ThemedImage
                            image={open}
                            alt={open.alt[locale]}
                            sizes="95vw"
                            className="h-auto max-h-[95dvh] w-auto max-w-[95vw] rounded-lg"
                        />
                        <button
                            type="button"
                            onClick={() => dialog.current?.close()}
                            aria-label={labels.close}
                            className="absolute right-2 top-2 cursor-pointer rounded-full border bg-background p-2 text-foreground shadow"
                        >
                            <X className="size-4" aria-hidden />
                        </button>
                    </>
                )}
            </dialog>
        </>
    );
}

function ThemedImage({
    image,
    alt,
    sizes,
    className,
}: {
    image: ProjectImage;
    alt: string;
    sizes: string;
    className: string;
}) {
    const size = { width: image.width, height: image.height, sizes };

    // Images load lazily, so the browser never downloads the hidden theme's variant.
    return (
        <>
            <Image src={image.src} alt={alt} {...size} className={cn(className, image.srcDark && "dark:hidden")} />
            {image.srcDark && (
                <Image src={image.srcDark} alt={alt} {...size} className={cn(className, "hidden dark:block")} />
            )}
        </>
    );
}
