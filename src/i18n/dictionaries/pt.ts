// Interface text in Portuguese. en.ts has the same keys: its type is this object's.
export const pt = {
    meta: {
        title: "André Melo — Desenvolvedor Full-Stack",
        description:
            "Desenvolvedor Full-Stack em Itajaí, SC: .NET, Angular, TypeScript e PHP. Experiência, projetos e bibliotecas open source.",
    },
    skipToContent: "Pular para o conteúdo",
    nav: {
        label: "Seções",
        about: "Sobre",
        experience: "Experiência",
        projects: "Projetos",
        skills: "Habilidades",
        education: "Formação",
        hobbies: "Hobbies",
        contact: "Contato",
        openMenu: "Abrir menu",
        closeMenu: "Fechar menu",
    },
    theme: {
        toggle: "Alternar tema claro e escuro",
    },
    language: {
        // The link to the other locale's page, written in that locale.
        switchTo: "English",
        switchToLabel: "View this page in English",
        // Shown on the other locale's page to visitors whose browser prefers this locale.
        suggestion: "Esta página também está em português.",
        suggestionAction: "Ver em português",
        dismiss: "Fechar",
    },
    hero: {
        role: "Desenvolvedor Full-Stack",
        location: "Itajaí, SC — Brasil",
        openTo: "Aberto a vagas de desenvolvedor full-stack ou back-end, júnior ou pleno: remotas ou na região de Itajaí.",
        summary:
            "Desenvolvo sistemas web de ponta a ponta com .NET, Angular, TypeScript e PHP. Gosto de deixar APIs rápidas, cobrir o que importa com testes e transformar o que se repete em bibliotecas reutilizáveis.",
        journey:
            "Comecei em olimpíadas de matemática e informática, passei pelos cursos CS50 de Harvard e entrei na área pelo suporte, antes de chegar ao desenvolvimento.",
        resume: "Currículo",
        resumeLabel: "Abrir meu currículo em PDF numa nova aba",
    },
    experience: {
        title: "Experiência",
        present: "presente",
    },
    projects: {
        title: "Projetos",
        other: "Outros projetos",
        details: "Como foi feito",
        images: { enlarge: "Ampliar", close: "Fechar" },
        problem: "O problema",
        architecture: "Arquitetura",
        decisions: "Decisões",
        links: {
            live: "Ver no ar",
            guest: "Testar como convidado",
            repo: "Código",
            docs: "Documentação",
            api: "Referência da API",
            adrs: "Decisões (ADRs)",
            package: "Pacote",
            full: "Versão completa",
        },
        downloads: "{count} downloads",
        totalDownloads: "{count} downloads no NuGet",
    },
    skills: {
        title: "Habilidades",
        groups: {
            language: "Linguagens",
            backend: "Back-end",
            frontend: "Front-end",
            database: "Bancos de dados",
            architecture: "Arquitetura",
            testing: "Testes",
            tool: "DevOps e ferramentas",
        },
    },
    education: {
        title: "Formação",
        degree: "Bacharelado em Ciência da Computação",
        gpa: "Média geral {gpa}/10",
        expected: "previsão de conclusão",
        courses: "Certificações e cursos",
        achievements: "Conquistas",
        languages: "Idiomas",
    },
    hobbies: {
        title: "Hobbies",
        intro: "Quando não estou programando, provavelmente estou jogando, vendo anime, lendo ou ouvindo rock.",
        categories: {
            game: "Jogos",
            anime: "Animes",
            manga: "Mangás e manhwas",
            book: "Livros",
            novel: "Novels",
            music: "Música",
        },
        status: {
            current: "agora",
            favorite: "favorito",
        },
        showAll: "Ver as listas de jogos, animes, livros e música",
        showLess: "Ocultar as listas",
    },
    contact: {
        title: "Contato",
        intro: "Aberto a oportunidades e projetos. Pode me chamar por e-mail ou WhatsApp.",
        email: "E-mail",
        phone: "Telefone",
        whatsapp: "WhatsApp",
        copy: "Copiar {what}",
        copied: "Copiado",
    },
    footer: {
        builtWith: "Feito com Next.js e Tailwind CSS.",
        source: "Código-fonte",
    },
    notFound: {
        title: "Página não encontrada",
        back: "Voltar para o início",
    },
};

export type Dictionary = typeof pt;
