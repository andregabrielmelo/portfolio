import { notFound } from "next/navigation";

// Any other path under a locale: renders [lang]/not-found.tsx inside the site's layout, instead of
// Next's bare default 404.
export default function CatchAll() {
    notFound();
}
