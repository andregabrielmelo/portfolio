import Image from "next/image";

import Section from "@/app/components/Section";
import { cn } from "@/app/lib/utils";
import { skillGroups, skills } from "@/content/skills";
import type { Skill } from "@/content/types";
import type { Dictionary } from "@/i18n/dictionaries";

export default function SkillsSection({ dict }: { dict: Dictionary }) {
    return (
        <Section id="skills" title={dict.skills.title}>
            <div className="flex flex-col gap-8">
                {skillGroups.map((group) => (
                    <div key={group}>
                        <h3 className="mb-3 text-sm font-medium text-muted-foreground">{dict.skills.groups[group]}</h3>
                        <ul className="flex flex-wrap gap-2">
                            {skills
                                .filter((skill) => skill.group === group)
                                .map((skill) => (
                                    <SkillItem key={skill.name} skill={skill} />
                                ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    );
}

function SkillItem({ skill }: { skill: Skill }) {
    if (skill.group === "architecture") {
        return <li className="rounded-lg border px-3 py-1.5 text-sm leading-7">{skill.name}</li>;
    }

    return (
        <li className="flex items-center gap-2 rounded-lg border py-1.5 pl-1.5 pr-3 text-sm">
            <span
                className="flex size-7 shrink-0 items-center justify-center rounded-md bg-secondary"
                style={skill.tint ? { background: skill.tint } : undefined}
                aria-hidden
            >
                {skill.logo ? (
                    <Image
                        src={skill.logo}
                        alt=""
                        width={18}
                        height={18}
                        className={cn("size-[18px]", skill.darkInvert && "dark:invert")}
                    />
                ) : (
                    <span className="font-mono text-[10px] font-bold">{initials(skill.name)}</span>
                )}
            </span>
            {skill.name}
        </li>
    );
}

function initials(name: string): string {
    return name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase();
}
