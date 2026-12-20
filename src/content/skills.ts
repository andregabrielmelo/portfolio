import type { Skill, SkillGroup } from "./types";

/** In the order the groups are shown. */
export const skillGroups: SkillGroup[] = [
    "language",
    "backend",
    "frontend",
    "database",
    "architecture",
    "testing",
    "tool",
];

// The same groups and order as the resume (github.com/andregabrielmelo/resume, src/*/skills.tex).
export const skills: Skill[] = [
    // Languages
    { name: "C#", group: "language", logo: "/logos/csharp.svg", tint: "#a179dc26" },
    { name: "TypeScript", group: "language", logo: "/logos/typescript.svg", tint: "#3178c626" },
    { name: "PHP", group: "language", logo: "/logos/php.svg", tint: "#777bb426" },
    { name: "SQL", group: "language" },
    { name: "JavaScript", group: "language", logo: "/logos/javascript.svg", tint: "#f7df1e26" },
    {
        name: "Python",
        group: "language",
        logo: "/logos/python.svg",
        tint: "linear-gradient(135deg, #3776ab26, #ffd43b26)",
    },
    { name: "Java", group: "language", logo: "/logos/java.svg", tint: "#f8981d26", darkInvert: true },
    { name: "C", group: "language", logo: "/logos/c.svg", tint: "#a8b9cc26" },
    { name: "HTML", group: "language", logo: "/logos/html.svg", tint: "#e34f2626" },
    { name: "CSS", group: "language", logo: "/logos/css.svg", tint: "#1572b626" },

    // Back end
    { name: ".NET", group: "backend", logo: "/logos/dotnet.svg", tint: "#512bd426" },
    { name: "ASP.NET Core", group: "backend", logo: "/logos/dotnet.svg", tint: "#512bd426" },
    { name: "EF Core", group: "backend", logo: "/logos/dotnet.svg", tint: "#512bd426" },
    { name: "FastEndpoints", group: "backend" },
    { name: "Dapper", group: "backend" },
    { name: "Yii2", group: "backend", logo: "/logos/yii.svg", tint: "#40b3d826" },
    { name: "Laravel", group: "backend", logo: "/logos/laravel.svg", tint: "#ff2d2026" },
    { name: "NestJS", group: "backend", logo: "/logos/nestjs.svg", tint: "#f5005726" },
    { name: "Express", group: "backend", logo: "/logos/express.svg", tint: "#a7a7a726", darkInvert: true },
    { name: "Prisma", group: "backend", logo: "/logos/prisma.svg", tint: "#a7a7a726", darkInvert: true },
    { name: "OpenAI API", group: "backend", logo: "/logos/openai.svg", tint: "#a7a7a726", darkInvert: true },

    // Front end
    { name: "Angular", group: "frontend", logo: "/logos/angular.svg", tint: "#b52e3126" },
    { name: "React", group: "frontend", logo: "/logos/react.svg", tint: "#61dafb26" },
    { name: "Next.js", group: "frontend", logo: "/logos/nextjs.svg", tint: "#a7a7a726", darkInvert: true },
    { name: "Tailwind CSS", group: "frontend", logo: "/logos/tailwindcss.svg", tint: "#38b2ac26" },

    // Databases
    { name: "PostgreSQL", group: "database", logo: "/logos/postgresql.svg", tint: "#33679126" },
    { name: "SQL Server", group: "database", logo: "/logos/sqlserver.svg", tint: "#b71d1d26" },
    { name: "MariaDB", group: "database", logo: "/logos/mariadb.svg", tint: "#c0765a26" },
    { name: "MySQL", group: "database", logo: "/logos/mysql.svg", tint: "#00758f26" },
    { name: "Redis", group: "database", logo: "/logos/redis.svg", tint: "#dc382d26" },
    { name: "MongoDB", group: "database", logo: "/logos/mongodb.svg", tint: "#4e9d4b26" },
    { name: "SQLite", group: "database", logo: "/logos/sqlite.svg", tint: "#003b5726" },

    // Architecture: ideas rather than tools, so they're shown without a logo.
    { name: "Clean Architecture", group: "architecture" },
    { name: "Domain-Driven Design (DDD)", group: "architecture" },
    { name: "CQRS", group: "architecture" },
    { name: "REST APIs", group: "architecture" },
    { name: "Outbox pattern", group: "architecture" },
    { name: "OIDC", group: "architecture" },

    // Testing
    { name: "xUnit", group: "testing", logo: "/logos/xunit.svg", tint: "#bbbbbb26" },
    { name: "PHPUnit", group: "testing" },
    { name: "Jest", group: "testing", logo: "/logos/jest.svg", tint: "#8f3e5526" },

    // DevOps and tools
    { name: "Docker", group: "tool", logo: "/logos/docker.svg", tint: "#2496ed26" },
    { name: "Podman", group: "tool", logo: "/logos/podman.svg", tint: "#892ca026" },
    { name: "Red Hat OpenShift", group: "tool", logo: "/logos/openshift.svg", tint: "#ee000026" },
    { name: ".NET Aspire", group: "tool", logo: "/logos/dotnet.svg", tint: "#512bd426" },
    { name: "GitHub Actions", group: "tool", logo: "/logos/githubactions.svg", tint: "#2088ff26" },
    { name: "CodeQL", group: "tool" },
    { name: "nginx", group: "tool", logo: "/logos/nginx.svg", tint: "#00963926" },
    { name: "Linux", group: "tool", logo: "/logos/linux.svg", tint: "#fcc62426", darkInvert: true },
    { name: "Git", group: "tool", logo: "/logos/git.svg", tint: "#f0503226" },
    { name: "GitHub", group: "tool", logo: "/logos/github.svg", tint: "#a7a7a726", darkInvert: true },
    { name: "AWS", group: "tool", logo: "/logos/aws.svg", tint: "#ff990026", darkInvert: true },
];
