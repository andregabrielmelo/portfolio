import type { Localized } from "@/i18n/config";

export type Role = {
    title: Localized;
    /** "YYYY-MM" */
    start: string;
    /** "YYYY-MM"; left out while it's the current role. */
    end?: string;
    stack: string[];
    highlights: Localized[];
};

/** One company, with the roles held there, newest first. */
export type Experience = {
    company: string;
    location: string;
    roles: Role[];
};

/** `guest` is a live site that opens without an account, shown as a button above the other links. */
export type ProjectLinkKind = "live" | "guest" | "repo" | "docs" | "api" | "adrs" | "package" | "full";

/** `label` replaces the kind's label, e.g. to tell two repositories apart. */
export type ProjectLink = { kind: ProjectLinkKind; href: string; label?: string };

/** A package shown inside a project. NuGet ones also show their download count, fetched from NuGet. */
export type Package = {
    id: string;
    /** Where it's published; NuGet when left out. */
    registry?: "nuget" | "npm";
    description: Localized;
    repo: string;
};

/** A screenshot in public/projects/, shown in the project's card and whole when it's opened. */
export type ProjectImage = {
    /** Path under public/. */
    src: string;
    /** The same screen in the dark theme, with the same size. */
    srcDark?: string;
    alt: Localized;
    width: number;
    height: number;
};

export type Project = {
    slug: string;
    name: Localized;
    summary: Localized;
    stack: string[];
    links: ProjectLink[];
    /** Screenshots, the main one first. */
    images?: ProjectImage[];
    /** The "how it's built" panel of a featured project. */
    details?: {
        problem: Localized;
        architecture: Localized;
        decisions: Localized[];
    };
    packages?: Package[];
};

/** A smaller project, listed in one line. */
export type OtherProject = {
    name: string;
    description: Localized;
    stack: string[];
    href: string;
};

export type SkillGroup = "language" | "backend" | "frontend" | "database" | "architecture" | "testing" | "tool";

export type Skill = {
    name: string;
    group: SkillGroup;
    /** Path under public/; without one, the skill shows its initials. */
    logo?: string;
    /** Background tint behind the logo. */
    tint?: string;
    /** Inverts the logo in the dark theme, for black logos. */
    darkInvert?: boolean;
};

export type HobbyCategory = "game" | "anime" | "manga" | "book" | "novel" | "music";

export type Hobby = {
    category: HobbyCategory;
    /** The same in both languages, or one for each when the work is known by a translated title. */
    title: string | Localized;
    note?: Localized;
    /** Path under public/, e.g. "/hobbies/factorio.jpg". */
    cover?: string;
    link?: string;
    status?: "current" | "favorite";
};
