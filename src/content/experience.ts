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
                        pt: "Reduzi em até 10× o tempo de resposta de APIs, medido com Grafana, com alguns endpoints passando de segundos para milissegundos. Usei índices, fim do N+1, carregamento seletivo e cache de models e queries.",
                        en: "Cut API response times by up to 10×, measured with Grafana, with some endpoints going from seconds to milliseconds. Used indexes, N+1 removal, selective loading, and model and query caching.",
                    },
                    {
                        pt: "Otimizei endpoints de pedidos, faturas, processos, pessoas e NCMs, em um sistema no qual algumas telas levavam de 30 a 60 segundos para carregar.",
                        en: "Optimized endpoints for orders, invoices, processes, people and NCM codes, in a system where some screens took 30–60 seconds to load.",
                    },
                    {
                        pt: "Implementei o webhook da integração de boletos, que atualiza automaticamente os boletos de todos os clientes.",
                        en: "Built a webhook for the bank slip (boleto) integration that updates all clients' slips automatically.",
                    },
                    {
                        pt: "Propus padrões adotados pelo time: exceções para erros da API, Active Record conforme as recomendações do framework e seleção de campos e relações por query parameters.",
                        en: "Proposed standards the team adopted: exceptions for API errors, framework-recommended Active Record usage, and query parameters to select fields and relations.",
                    },
                    {
                        pt: "Simplifiquei fluxos existentes, melhorei a arquitetura do projeto e orientei o time em problemas recorrentes, como falta de memória em relatórios e queries lentas.",
                        en: "Simplified existing flows, improved the project's architecture, and advised the team on recurring problems such as out-of-memory errors in reports and slow queries.",
                    },
                    {
                        pt: "Incentivei o uso de debuggers e profiling e recomendei melhorias, como enviar mais dados do usuário ao Zendesk.",
                        en: "Encouraged the use of debuggers and profiling, and recommended product improvements such as sending richer user data to Zendesk.",
                    },
                    {
                        pt: "Corrigi bugs e entreguei melhorias em PHP e Angular nos módulos Comercial, Financeiro e Comex de um ERP usado por cerca de 120 empresas e 300 usuários.",
                        en: "Fixed bugs and delivered improvements in PHP and Angular across the Sales, Finance and Foreign Trade modules of an ERP used by about 120 companies and 300 users.",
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
                        pt: "Criei um workflow com GPT-4o-mini, lançado em produção, que lê pedidos de cotação nas caixas de e-mail escolhidas pelos usuários e gera cotações em cerca de 1 minuto, contra 10 a 30 minutos à mão (estimativa).",
                        en: "Built a GPT-4o-mini workflow, released to production, that reads emailed quote requests from inboxes chosen by users and creates quotations in about 1 minute, versus an estimated 10–30 minutes by hand.",
                    },
                    {
                        pt: "Validei o JSON retornado pelo modelo com os dados do sistema, como NCMs, containers, serviços, pessoas, origens, destinos e endereços, com processamento paralelo de clientes.",
                        en: "Validated the model's JSON output against system data, including NCM codes, containers, services, contacts, origins, destinations and addresses, and processed clients in parallel.",
                    },
                    {
                        pt: "Acelerei o portal web de clientes com multithreading em C#, código otimizado e ajuste de queries no SQL Server.",
                        en: "Sped up the client web portal with C# multithreading, code optimizations and SQL Server query tuning.",
                    },
                    {
                        pt: "Desenvolvi relatórios e termos compartilhados e agendas por cliente em um sistema com mais de 150 clientes.",
                        en: "Built shared report and contract templates and client-specific schedules for a system with 150+ clients.",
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
                        pt: "Resolvi cerca de 10 a 20 chamados e respondi de 40 a 60 por dia, de dúvidas rápidas a análises detalhadas de cotações, processos, faturas e financeiro.",
                        en: "Resolved about 10–20 tickets a day and replied to 40–60, from quick questions to in-depth analysis of quotations, processes, invoices and financials.",
                    },
                    {
                        pt: "Atendi clientes por chat, telefone, reuniões e visitas presenciais, reportei bugs ao time de desenvolvimento e documentei funcionalidades usadas no onboarding.",
                        en: "Supported clients by chat, phone, meetings and on-site visits, reported bugs to developers, and documented features later used to onboard new hires.",
                    },
                ],
            },
        ],
    },
];
