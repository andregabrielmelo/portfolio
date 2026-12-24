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
                        pt: "Reduzi em até 10× o tempo de resposta de endpoints lentos do ERP, alguns de 30 a 60 segundos, em pessoas, processos, pedidos, faturas e NCMs: índices, fim do N+1, carregamento seletivo e cache.",
                        en: "Cut the response time of slow ERP endpoints by up to 10×, some of which took 30 to 60 seconds, across people, processes, orders, invoices and NCM tariff codes: indexes, no more N+1 queries, selective loading and caching.",
                    },
                    {
                        pt: "Implementei o webhook da integração de boletos, que atualiza automaticamente os boletos de todos os clientes.",
                        en: "Built the webhook for the bank slip (boleto) integration, which updates every customer's slips automatically.",
                    },
                    {
                        pt: "Propus padrões que a equipe adotou no back-end: erros por exceções, Active Record conforme as recomendações do Yii2 e seleção de campos e relações por parâmetros da URL; também incentivei o uso de debugger e profiling.",
                        en: "Proposed back-end standards the team adopted: errors as exceptions, Active Record used as Yii2 recommends, and fields and relations selected through query parameters; also encouraged debuggers and profiling.",
                    },
                    {
                        pt: "Corrijo bugs e faço melhorias em PHP e Angular nos módulos Comercial, Financeiro e Comércio Exterior, incluindo diagnóstico de falta de memória em relatórios.",
                        en: "Fix bugs and make improvements in PHP and Angular across the Sales, Finance and Foreign Trade modules, including diagnosing out-of-memory failures in reports.",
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
                stack: ["C#", ".NET", "Angular", "SQL Server", "MailKit", "OpenAI API"],
                highlights: [
                    {
                        pt: "Criei um workflow em produção que lê pedidos de cotação por e-mail, extrai os dados com GPT-4o-mini e os valida com o cadastro do sistema (NCMs, contêineres, serviços, endereços): abrir uma cotação passou de 10 a 30 minutos à mão para cerca de 1 minuto.",
                        en: "Built a workflow, live in production, that reads quotation requests from email, extracts the data with GPT-4o-mini and checks it against the system's records (NCM codes, containers, services, addresses): opening a quotation went from 10 to 30 minutes by hand to about 1 minute.",
                    },
                    {
                        pt: "Desenvolvi relatórios e termos em modelos compartilhados entre os clientes, e agendas personalizadas para cada um, numa base de mais de 150 clientes.",
                        en: "Built reports and terms as templates shared across customers, and schedules tailored to each one, for a base of more than 150 customers.",
                    },
                    {
                        pt: "Otimizei queries no SQL Server e trechos em C# do portal web de clientes.",
                        en: "Optimized SQL Server queries and C# code in the customer web portal.",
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
                        pt: "Resolvi cerca de 10 a 20 chamados por dia, de dúvidas a erros em cotações, processos e faturas, por ticket, chat, telefone, reunião e visitas a clientes.",
                        en: "Solved about 10 to 20 tickets a day, from quick questions to errors in quotations, processes and invoices, by ticket, chat, phone, meetings and customer visits.",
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
