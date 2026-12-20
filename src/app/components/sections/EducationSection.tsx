import { ArrowUpRight, GraduationCap, Languages, Trophy } from "lucide-react";

import Section from "@/app/components/Section";
import { achievements, courses, degree, spokenLanguages } from "@/content/education";
import type { Locale } from "@/i18n/config";
import { format, formatMonth } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

export default function EducationSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
    return (
        <Section id="education" title={dict.education.title}>
            <div className="flex gap-3">
                <GraduationCap className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-hidden />
                <div>
                    <h3 className="font-semibold">{dict.education.degree}</h3>
                    <p className="text-sm">{degree.school}</p>
                    <p className="text-sm text-muted-foreground">
                        {formatMonth(degree.start, locale)} – {dict.education.expected} {degree.expectedEnd} ·{" "}
                        {format(dict.education.gpa, { gpa: degree.gpa[locale] })}
                    </p>
                </div>
            </div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
                <div>
                    <h3 className="mb-3 font-semibold">{dict.education.courses}</h3>
                    <ul className="flex flex-col gap-2 text-sm">
                        {courses.map((course) => (
                            <li key={course.name}>
                                <a
                                    href={course.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-start gap-1 underline-offset-4 hover:underline"
                                    lang="en"
                                >
                                    {course.name}
                                    <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 text-muted-foreground" aria-hidden />
                                </a>
                                <span className="text-muted-foreground">
                                    {" "}
                                    · {course.issuer} · {course.year}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex flex-col gap-8">
                    <div>
                        <h3 className="mb-3 flex items-center gap-2 font-semibold">
                            <Trophy className="size-4 text-muted-foreground" aria-hidden />
                            {dict.education.achievements}
                        </h3>
                        <ul className="flex flex-col gap-2 text-sm">
                            {achievements.map((achievement) => (
                                <li key={achievement.year}>
                                    {achievement.name[locale]}
                                    <span className="text-muted-foreground"> · {achievement.year}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="mb-3 flex items-center gap-2 font-semibold">
                            <Languages className="size-4 text-muted-foreground" aria-hidden />
                            {dict.education.languages}
                        </h3>
                        <ul className="flex flex-col gap-2 text-sm">
                            {spokenLanguages.map((language) => (
                                <li key={language.name.en}>
                                    {language.name[locale]}
                                    <span className="text-muted-foreground"> · {language.level[locale]}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </Section>
    );
}
