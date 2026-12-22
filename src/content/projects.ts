import type { OtherProject, Project } from "./types";

const gh = (repo: string) => `https://github.com/andregabrielmelo/${repo}`;

export const featuredProjects: Project[] = [
    {
        slug: "cartly",
        name: { pt: "Cartly", en: "Cartly" },
        summary: {
            pt: "Listas de compras para o supermercado: itens com quantidade, unidade e preço, o total da lista e do que já está no carrinho, e convites por e-mail ou link para editar a mesma lista em conjunto. No ar: teste como convidado, sem cadastro.",
            en: "Shopping lists for the supermarket: items with a quantity, unit and price, the list's total and what's already in the cart, and invitations by email or link to edit the same list together. Live: try it as a guest, no sign-up.",
        },
        stack: [".NET", "FastEndpoints", "EF Core", "PostgreSQL", "Redis", "Angular", "Tailwind CSS", ".NET Aspire", "Docker"],
        links: [
            { kind: "live", href: "https://cartly.andremelo.me" },
            { kind: "api", href: "https://cartly.andremelo.me/api/scalar/v1" },
            { kind: "repo", href: gh("cartly") },
            { kind: "adrs", href: `${gh("cartly")}/tree/main/docs/content/architecture-decisions` },
        ],
        images: [
            {
                src: "/projects/cartly-list-light.webp",
                srcDark: "/projects/cartly-list-dark.webp",
                alt: {
                    pt: "Uma lista de compras no Cartly: o total da lista e do carrinho, os itens a comprar com quantidade e preço, e os que já estão no carrinho",
                    en: "A shopping list in Cartly: the list's and the cart's totals, the items to buy with their quantity and price, and those already in the cart",
                },
                width: 1600,
                height: 1353,
            },
            {
                src: "/projects/cartly-share.webp",
                alt: {
                    pt: "Compartilhar uma lista no Cartly: convite por e-mail, pessoas com acesso e link de convite",
                    en: "Sharing a list in Cartly: invitation by email, the people with access and an invite link",
                },
                width: 1600,
                height: 1000,
            },
            {
                src: "/projects/cartly-phone-light.webp",
                srcDark: "/projects/cartly-phone-dark.webp",
                alt: { pt: "Uma lista de compras do Cartly no celular", en: "A Cartly shopping list on a phone" },
                width: 780,
                height: 1688,
            },
        ],
        details: {
            problem: {
                pt: "Fazer as compras da casa a partir de uma lista só, que todos editam, sabendo quanto vai custar antes de chegar ao caixa.",
                en: "Shop for the household from a single list that everyone edits, knowing what it will cost before reaching the checkout.",
            },
            architecture: {
                pt: "Clean Architecture em quatro camadas (Core, UseCases, Infrastructure, Web), endpoints no padrão REPR com FastEndpoints e CQRS com Mediator. O .NET Aspire orquestra tudo no desenvolvimento e gera o Docker Compose de produção, que roda atrás de nginx. As migrações também ficam no AppHost, com AddEFMigrations(): em produção, um bundle do EF Core roda num contêiner e a API só sobe quando ele termina.",
                en: "Clean Architecture in four layers (Core, UseCases, Infrastructure, Web), REPR endpoints with FastEndpoints and CQRS with Mediator. .NET Aspire runs everything in development and generates the production Docker Compose file, which runs behind nginx. Migrations are declared in the AppHost too, with AddEFMigrations(): in production an EF Core bundle runs in a container, and the API starts only once it finishes.",
            },
            decisions: [
                {
                    pt: "Dinheiro exato: os preços nunca perdem um centavo, arredondam como no cupom fiscal e dividem totais sem sobras.",
                    en: "Exact money: prices never lose a cent, round like a till receipt and split totals with nothing left over.",
                },
                {
                    pt: "Concorrência otimista com versões por agregado e ETags, para duas pessoas editando a mesma lista não sobrescreverem uma à outra.",
                    en: "Optimistic concurrency with aggregate versions and ETags, so two people editing the same list don't overwrite each other.",
                },
                {
                    pt: "Contrato da API versionado no repositório e referência pública com Scalar.",
                    en: "The API contract committed to the repository, and a public reference with Scalar.",
                },
                {
                    pt: "Seis suítes de testes, de unidade a ponta a ponta no navegador: unidade, integração, funcionais e arquitetura no back-end, Aspire com Playwright e Vitest no front-end.",
                    en: "Six test suites, from unit to browser end-to-end: unit, integration, functional and architecture on the back end, Aspire with Playwright, and Vitest on the front end.",
                },
                {
                    pt: "Mais de 40 decisões de arquitetura registradas em ADRs.",
                    en: "More than 40 architecture decisions recorded as ADRs.",
                },
            ],
        },
    },
    {
        slug: "template",
        name: { pt: "Template Full-Stack .NET + Angular", en: "Full-Stack .NET + Angular Template" },
        summary: {
            pt: "Template open source do GitHub para começar projetos full-stack com .NET 11 e Angular: login com ASP.NET Core Identity, permissões, rate limiting, cache com Redis, e-mails, interface com Spartan UI, testes até o navegador e deploy pronto com Docker Compose e gateway YARP. Uma versão completa acrescenta Keycloak com backend for frontend, jobs em background, outbox transacional, auditoria e armazenamento de arquivos.",
            en: "An open-source GitHub template for starting full-stack projects with .NET 11 and Angular: ASP.NET Core Identity sign-in, permissions, rate limiting, Redis caching, emails, a Spartan UI interface, tests up to the browser, and a ready deployment with Docker Compose and a YARP gateway. A full version adds Keycloak with a backend for frontend, background jobs, a transactional outbox, auditing and file storage.",
        },
        stack: [
            ".NET",
            "Angular",
            "Tailwind CSS",
            "PostgreSQL",
            "Redis",
            ".NET Aspire",
            "YARP",
            "Docker",
            "GitHub Actions",
        ],
        links: [
            { kind: "repo", href: gh("dotnet-angular-aspire-template-simple") },
            { kind: "docs", href: "https://andregabrielmelo.github.io/dotnet-angular-aspire-template-simple/" },
            // Its features are on develop; main still has only the skeleton.
            { kind: "full", href: `${gh("dotnet-angular-aspire-template")}/tree/develop` },
        ],
        images: [
            {
                src: "/projects/template-users-light.webp",
                srcDark: "/projects/template-users-dark.webp",
                alt: {
                    pt: "A tabela de usuários do template, com ordenação e paginação",
                    en: "The template's users table, with sorting and paging",
                },
                width: 1600,
                height: 1000,
            },
            {
                src: "/projects/template-aspire-light.webp",
                srcDark: "/projects/template-aspire-dark.webp",
                alt: {
                    pt: "O painel do .NET Aspire com os serviços do template rodando: PostgreSQL, Redis, Mailpit, API e Angular",
                    en: "The .NET Aspire dashboard with the template's services running: PostgreSQL, Redis, Mailpit, the API and Angular",
                },
                width: 1600,
                height: 1000,
            },
        ],
        details: {
            problem: {
                pt: "Começar cada projeto novo já com a base que quase todo sistema precisa (autenticação, permissões, cache, e-mail, testes, CI), em vez de refazê-la.",
                en: "Start each new project with the groundwork almost every system needs (sign-in, permissions, caching, email, tests, CI) instead of rebuilding it.",
            },
            architecture: {
                pt: "Um esqueleto com uma funcionalidade real (User) ligada de ponta a ponta, para mostrar onde cada coisa fica: Clean Architecture, FastEndpoints e Mediator (REPR + CQRS), EF Core com PostgreSQL e Angular, tudo orquestrado pelo .NET Aspire. Um script renomeia o template para o projeto novo.",
                en: "A skeleton with one real feature (User) wired end to end, to show where things belong: Clean Architecture, FastEndpoints and Mediator (REPR + CQRS), EF Core with PostgreSQL, and Angular, all run by .NET Aspire. A script renames the template to the new project.",
            },
            decisions: [
                {
                    pt: "Os tipos base de domínio saíram do template e viraram pacotes no NuGet (abaixo), reutilizados pelo Cartly.",
                    en: "The domain base types moved out of the template into NuGet packages (below), which Cartly reuses.",
                },
                {
                    pt: "Deploy de produção publicado pelo próprio AppHost do Aspire, com as migrações num bundle do EF Core que a API espera terminar.",
                    en: "A production deployment published by the Aspire AppHost itself, with migrations in an EF Core bundle the API waits for.",
                },
                {
                    pt: "CI com workflows reutilizáveis do GitHub Actions, compartilhados por todos os repositórios.",
                    en: "CI with reusable GitHub Actions workflows, shared by every repository.",
                },
                {
                    pt: "Duas versões: a simples, com o que a maioria dos projetos precisa, e a completa, de onde copiar o resto.",
                    en: "Two versions: the simple one, with what most projects need, and the full one, to copy the rest from.",
                },
            ],
        },
    },
    {
        slug: "nuget",
        name: { pt: "Bibliotecas .NET no NuGet", en: ".NET libraries on NuGet" },
        summary: {
            pt: "Pacotes que extraí dos meus projetos e publiquei no NuGet, com CI e versionamento automáticos.",
            en: "Packages I extracted from my projects and published on NuGet, with automated CI and versioning.",
        },
        stack: ["C#", ".NET", "EF Core", "xUnit"],
        links: [{ kind: "package", href: "https://www.nuget.org/profiles/redakas" }],
        code: `Money.Rounded(10.00m, Currency.BRL).Allocate(1, 1, 1);
// BRL 3.34, BRL 3.33, BRL 3.33`,
        packages: [
            {
                id: "Redakas.SharedKernel",
                description: {
                    pt: "Entidades, agregados, value objects, exceções e eventos de domínio.",
                    en: "Entities, aggregate roots, value objects, domain exceptions and events.",
                },
                repo: gh("Redakas.SharedKernel"),
            },
            {
                id: "Redakas.Results",
                description: {
                    pt: "Result e Result<T> como unions do C#, sem dependências.",
                    en: "Result and Result<T> as C# unions, with no dependencies.",
                },
                repo: gh("Redakas.Results"),
            },
            {
                id: "Redakas.ValueObjects",
                description: {
                    pt: "Money, Quantity e ExchangeRate exatos às casas decimais de cada moeda.",
                    en: "Money, Quantity and ExchangeRate, exact to each currency's minor units.",
                },
                repo: gh("Redakas.ValueObjects"),
            },
            {
                id: "Redakas.Enumerations",
                description: {
                    pt: "Moedas (ISO 4217) e unidades de medida como smart enums.",
                    en: "Currencies (ISO 4217) and measurement units as smart enums.",
                },
                repo: gh("Redakas.Enumerations"),
            },
            {
                id: "Redakas.EntityFrameworkCore",
                description: {
                    pt: "Interceptors do EF Core para timestamps, versões e eventos de domínio.",
                    en: "EF Core interceptors for timestamps, versions and domain events.",
                },
                repo: gh("Redakas.EntityFrameworkCore"),
            },
            {
                id: "Redakas.Mediator",
                description: {
                    pt: "Behaviors de log e cache (HybridCache) para o Mediator.",
                    en: "Logging and caching (HybridCache) behaviors for Mediator.",
                },
                repo: gh("Redakas.Mediator"),
            },
            {
                id: "Redakas.Graphs",
                description: {
                    pt: "Grafos e algoritmos de caminho mínimo.",
                    en: "Graphs and path-finding algorithms.",
                },
                repo: gh("Graphs"),
            },
        ],
    },
    {
        slug: "tooling",
        name: { pt: "Configurações de TypeScript no npm", en: "TypeScript configs on npm" },
        summary: {
            pt: "As configurações que uso em projetos TypeScript e Angular, cada uma em seu próprio pacote e repositório. À parte, workflows reutilizáveis do GitHub Actions para todos os meus repositórios.",
            en: "The configs I use in TypeScript and Angular projects, each in its own package and repository. Separately, reusable GitHub Actions workflows for all my repositories.",
        },
        stack: ["TypeScript", "ESLint", "Angular", "GitHub Actions"],
        links: [{ kind: "repo", href: gh("workflows"), label: "GitHub Actions workflows" }],
        packages: [
            {
                id: "@redakas/eslint-config",
                registry: "npm",
                description: {
                    pt: "ESLint estrito com checagem de tipos, para TypeScript, Angular e testes.",
                    en: "Strict, type-aware ESLint for TypeScript, Angular and tests.",
                },
                repo: gh("redakas-eslint-config"),
            },
            {
                id: "@redakas/tsconfig",
                registry: "npm",
                description: {
                    pt: "TypeScript estrito: uma configuração base e outra para Angular.",
                    en: "Strict TypeScript: a base configuration and one for Angular.",
                },
                repo: gh("redakas-tsconfig"),
            },
            {
                id: "@redakas/prettier-config",
                registry: "npm",
                description: {
                    pt: "Opções do Prettier, com o parser do Angular para HTML.",
                    en: "Prettier options, with Angular's parser for HTML.",
                },
                repo: gh("redakas-prettier-config"),
            },
        ],
    },
];

export const otherProjects: OtherProject[] = [
    {
        name: "License Plate Detection",
        description: {
            pt: "Pipeline para treinar e avaliar um modelo YOLO que detecta placas de veículos.",
            en: "A pipeline that trains and evaluates a YOLO model to detect license plates.",
        },
        stack: ["Python", "YOLO"],
        href: gh("license-plate-detection-yolo"),
    },
    {
        name: "Mini Linux Filesystem",
        description: {
            pt: "Sistema de arquivos simplificado em C: arquivos, diretórios, metadados e controle de acesso.",
            en: "A simplified file system in C: files, directories, metadata and access control.",
        },
        stack: ["C"],
        href: gh("mini-linux-filesystem"),
    },
    {
        name: "Round Robin Scheduler",
        description: {
            pt: "Simulador de escalonamento Round Robin com vários núcleos, E/S bloqueante e processos inseridos em execução.",
            en: "A Round Robin scheduling simulator with multiple cores, blocking I/O and processes added while running.",
        },
        stack: ["Java"],
        href: gh("round-robin-scheduling-algorithm"),
    },
    {
        name: "GALS",
        description: {
            pt: "Uma pequena linguagem com analisadores léxico e sintático gerados pelo GALS.",
            en: "A small language with lexical and syntax analyzers generated by GALS.",
        },
        stack: ["Java"],
        href: gh("gals"),
    },
    {
        name: "ssh-hardening",
        description: {
            pt: "Configuração endurecida do OpenSSH para Ubuntu, instalada com um script.",
            en: "A hardened OpenSSH server config for Ubuntu, installed with one script.",
        },
        stack: ["Shell", "Linux"],
        href: gh("ssh-hardening"),
    },
    {
        name: "Life Saving Championship",
        description: {
            pt: "Aplicação para criar e gerenciar campeonatos de salvamento aquático.",
            en: "An app to create and run life saving championships.",
        },
        stack: ["TypeScript", "Next.js"],
        href: gh("control-life-saving-champioship"),
    },
];
