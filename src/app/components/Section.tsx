import { cn } from "@/app/lib/utils";

/** A page section with an anchor id and a heading, offset so the sticky header doesn't cover it. */
export default function Section({
    id,
    title,
    children,
    className,
}: {
    id: string;
    title: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-20 py-12", className)}>
            <h2 id={`${id}-title`} className="mb-8 text-2xl font-bold tracking-tight">
                {title}
            </h2>
            {children}
        </section>
    );
}

/** A small label for a technology. */
export function Tag({ children }: { children: React.ReactNode }) {
    return (
        <li className="rounded-md bg-secondary px-2 py-0.5 font-mono text-xs text-secondary-foreground">{children}</li>
    );
}

export function TagList({ items, className }: { items: string[]; className?: string }) {
    if (items.length === 0) return null;
    return (
        <ul className={cn("flex flex-wrap gap-1.5", className)}>
            {items.map((item) => (
                <Tag key={item}>{item}</Tag>
            ))}
        </ul>
    );
}
