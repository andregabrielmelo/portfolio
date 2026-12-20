import type { Experience } from "./types";

export const experience: Experience[] = [
    {
        company: "Seons Sistemas de Gestão",
        location: "Itajaí, SC",
        roles: [
            {
                title: { pt: "Desenvolvedor", en: "Software Developer" },
                start: "2026-01",
                stack: ["Angular", "TypeScript", "PHP", "Yii2", "MariaDB"],
                highlights: [
                    {
                        pt: "Reduzi em até 10× o tempo de resposta de APIs críticas, otimizando queries e models do Yii2 com índices, eliminação de N+1, carregamento seletivo de relacionamentos e cache.",
                        en: "Cut the response time of critical APIs by up to 10× by tuning Yii2 queries and models: indexes, no more N+1 queries, loading only the relations needed, and caching.",
                    },
                    {
                        pt: "Implementei testes de integração e E2E para os endpoints da API, reduzindo regressões em produção.",
                        en: "Added integration and end-to-end tests for the API endpoints, reducing regressions in production.",
                    },
                    {
                        pt: "Desenvolvi funcionalidades e corrigi bugs no back-end (PHP) e no front-end (Angular) dos módulos Comercial, Financeiro e Comércio Exterior de um ERP.",
                        en: "Built features and fixed bugs in the PHP back end and the Angular front end of an ERP's Sales, Finance and Foreign Trade modules.",
                    },
                ],
            },
        ],
    },
    {
        company: "Skychart Web Softwares",
        location: "Itajaí, SC",
        roles: [
            {
                title: { pt: "Estagiário de Desenvolvimento", en: "Developer Intern" },
                start: "2025-01",
                end: "2025-12",
                stack: ["C#", ".NET", "SQL Server", "MailKit", "OpenAI API"],
                highlights: [
                    {
                        pt: "Desenvolvi um workflow com IA (GPT-4o-mini) que automatiza cotações recebidas por e-mail, usando C#, MailKit e SQL Server, com processamento paralelo por cliente.",
                        en: "Built an AI workflow (GPT-4o-mini) that automates quotation requests received by email, with C#, MailKit and SQL Server, processing each customer in parallel.",
                    },
                    {
                        pt: "Melhorei o desempenho de um portal web de clientes com multithreading em C# e otimização de queries no SQL Server.",
                        en: "Made a customer web portal faster with multithreading in C# and SQL Server query optimization.",
                    },
                    {
                        pt: "Desenvolvi termos, relatórios e agendas personalizados conforme os requisitos de cada cliente.",
                        en: "Built custom terms, reports and schedules to each customer's requirements.",
                    },
                ],
            },
            {
                title: { pt: "Estagiário de Suporte", en: "Support Intern" },
                start: "2024-02",
                end: "2024-12",
                stack: [],
                highlights: [
                    {
                        pt: "Atendi clientes no uso do software e reportei bugs à equipe de desenvolvimento, ajudando na correção.",
                        en: "Helped customers use the software and reported bugs to the development team, helping fix them.",
                    },
                    {
                        pt: "Documentei funcionalidades e ferramentas internas, usadas no onboarding de novos colaboradores.",
                        en: "Documented features and internal tools, used to onboard new colleagues.",
                    },
                ],
            },
        ],
    },
];
