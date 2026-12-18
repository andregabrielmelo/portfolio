import Section, { TagList } from "@/app/components/Section";
import { experience } from "@/content/experience";
import type { Locale } from "@/i18n/config";
import { formatMonth } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function ExperienceSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    return (
        <Section id="experience" title={dict.experience.title}>
            <ol className="flex flex-col gap-10">
                {experience.map((job) => (
                    <li key={job.company}>
                        <h3 className="text-lg font-semibold">{job.company}</h3>
                        <p className="text-sm text-muted-foreground">{job.location}</p>

                        <ol className="mt-4 flex flex-col gap-6 border-l pl-6">
                            {job.roles.map((role) => (
                                <li key={role.start} className="relative">
                                    <span
                                        className="absolute -left-[1.85rem] top-1.5 size-3 rounded-full border-2 border-background bg-foreground"
                                        aria-hidden
                                    />
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                        <h4 className="font-medium">{role.title[locale]}</h4>
                                        <p className="text-sm text-muted-foreground">
                                            <time dateTime={role.start}>{formatMonth(role.start, locale)}</time>
                                            {" – "}
                                            {role.end ? (
                                                <time dateTime={role.end}>{formatMonth(role.end, locale)}</time>
                                            ) : (
                                                dict.experience.present
                                            )}
                                        </p>
                                    </div>
                                    <TagList items={role.stack} className="mt-2" />
                                    <ul className="mt-3 flex list-disc flex-col gap-1.5 pl-5 text-sm leading-relaxed marker:text-muted-foreground">
                                        {role.highlights.map((highlight) => (
                                            <li key={highlight.en}>{highlight[locale]}</li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    </li>
                ))}
            </ol>
        </Section>
    );
}
