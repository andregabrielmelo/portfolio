import { ArrowUpRight, ChevronRight, Download, Play } from "lucide-react";

import { Github } from "@/app/components/logos/Github";
import ProjectImages from "@/app/components/ProjectImages";
import Section, { TagList } from "@/app/components/Section";
import { buttonVariants } from "@/app/components/ui/button";
import { featuredProjects, otherProjects } from "@/content/projects";
import type { Package, Project } from "@/content/types";
import type { Locale } from "@/i18n/config";
import { format, formatNumber } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Downloads = Record<string, number> | null;

const registryUrls: Record<NonNullable<Package["registry"]>, string> = {
    nuget: "https://www.nuget.org/packages/",
    npm: "https://www.npmjs.com/package/",
};

export default function ProjectsSection({
    locale,
    dict,
    downloads,
}: {
    locale: Locale;
    dict: Dictionary;
    downloads: Downloads;
}) {
    return (
        <Section id="projects" title={dict.projects.title}>
            <ul className="grid gap-6">
                {featuredProjects.map((project) => (
                    <li key={project.slug} className="min-w-0">
                        <ProjectCard project={project} locale={locale} dict={dict} downloads={downloads} />
                    </li>
                ))}
            </ul>

            <h3 className="mb-4 mt-12 text-lg font-semibold">{dict.projects.other}</h3>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {otherProjects.map((project) => (
                    <li key={project.name}>
                        <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
                        >
                            {project.name}
                            <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-foreground" aria-hidden />
                        </a>
                        <p className="mt-1 text-sm text-muted-foreground">{project.description[locale]}</p>
                        <TagList items={project.stack} className="mt-2" />
                    </li>
                ))}
            </ul>
        </Section>
    );
}

function ProjectCard({
    project,
    locale,
    dict,
    downloads,
}: {
    project: Project;
    locale: Locale;
    dict: Dictionary;
    downloads: Downloads;
}) {
    const total =
        downloads && project.packages
            ? project.packages.reduce((sum, pkg) => sum + (downloads[pkg.id] ?? 0), 0)
            : null;
    const guestLink = project.links.find((link) => link.kind === "guest");
    const links = project.links.filter((link) => link !== guestLink);

    return (
        <article className="rounded-xl border bg-card p-6 text-card-foreground">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="text-lg font-semibold">{project.name[locale]}</h4>
                {total ? (
                    <p className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Download className="size-4" aria-hidden />
                        {format(dict.projects.totalDownloads, { count: formatNumber(total, locale) })}
                    </p>
                ) : null}
            </div>
            <p className="mt-2 leading-relaxed">{project.summary[locale]}</p>
            {guestLink && (
                <a
                    href={guestLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ className: "mt-4 font-semibold" })}
                >
                    <Play aria-hidden />
                    {guestLink.label ?? dict.projects.links.guest}
                </a>
            )}
            <TagList items={project.stack} className="mt-4" />

            {project.images && (
                <ProjectImages images={project.images} locale={locale} labels={dict.projects.images} />
            )}

            {project.packages && (
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                    {project.packages.map((pkg) => (
                        <PackageItem key={pkg.id} pkg={pkg} locale={locale} dict={dict} downloads={downloads} />
                    ))}
                </ul>
            )}

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {links.map((link) => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-medium underline-offset-4 hover:underline"
                        >
                            {link.label ?? dict.projects.links[link.kind]}
                            <ArrowUpRight className="size-4 text-muted-foreground" aria-hidden />
                        </a>
                    </li>
                ))}
            </ul>

            {project.details && (
                <details className="group mt-5 border-t pt-4">
                    <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-medium [&::-webkit-details-marker]:hidden">
                        <ChevronRight className="size-4 transition-transform group-open:rotate-90" aria-hidden />
                        {dict.projects.details}
                    </summary>
                    <dl className="mt-4 flex flex-col gap-4 text-sm leading-relaxed">
                        <div>
                            <dt className="font-medium">{dict.projects.problem}</dt>
                            <dd className="mt-1 text-muted-foreground">{project.details.problem[locale]}</dd>
                        </div>
                        <div>
                            <dt className="font-medium">{dict.projects.architecture}</dt>
                            <dd className="mt-1 text-muted-foreground">{project.details.architecture[locale]}</dd>
                        </div>
                        <div>
                            <dt className="font-medium">{dict.projects.decisions}</dt>
                            <dd className="mt-1">
                                <ul className="flex list-disc flex-col gap-1 pl-5 text-muted-foreground">
                                    {project.details.decisions.map((decision) => (
                                        <li key={decision.en}>{decision[locale]}</li>
                                    ))}
                                </ul>
                            </dd>
                        </div>
                    </dl>
                </details>
            )}
        </article>
    );
}

function PackageItem({
    pkg,
    locale,
    dict,
    downloads,
}: {
    pkg: Package;
    locale: Locale;
    dict: Dictionary;
    downloads: Downloads;
}) {
    const count = downloads?.[pkg.id];

    return (
        <li className="rounded-lg bg-secondary/50 p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <a
                    href={`${registryUrls[pkg.registry ?? "nuget"]}${pkg.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-medium underline-offset-4 hover:underline"
                >
                    {pkg.id}
                </a>
                <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    {count ? format(dict.projects.downloads, { count: formatNumber(count, locale) }) : null}
                    <a
                        href={pkg.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-foreground"
                        title={`${dict.projects.links.repo}: ${pkg.id}`}
                        aria-label={`${dict.projects.links.repo}: ${pkg.id}`}
                    >
                        <Github className="size-3.5" />
                    </a>
                </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{pkg.description[locale]}</p>
        </li>
    );
}
