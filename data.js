const PORTFOLIO = {
  // ── Informações pessoais ──────────────────────────────────────────────────
  name: "Yander Alves",
  label: "Backend Developer",
  bio: "Desenvolvedor Backend .NET com 2 anos de experiência em fintech — especializado em APIs REST, microsserviços e sistemas críticos de alta escala. Graduado em Ciência da Computação pela UFC.",
  navLogo: "yander.dev",
  footer: "Yander Alves De Carvalho · Desenvolvedor Backend",

  // ── Links do hero ─────────────────────────────────────────────────────────
  heroLinks: [
    {
      label: "GitHub",
      href: "https://github.com/Yanderalves",
      style: "primary",
      icon: `<svg width="15" height="15" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/yanderalves",
      style: "ghost",
      icon: `<svg width="14" height="14" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>`,
    },
    {
      label: "Currículo",
      href: "https://drive.google.com/file/d/1xZfNL9FgEhu1fMyCoLe6vN4vjoFeZeum/view?usp=drive_link",
      style: "ghost",
      icon: `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
    },
    {
      label: "E-mail",
      href: "mailto:yanderalves@alu.ufc.br",
      style: "ghost",
      icon: `<svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    },
  ],

  // ── Habilidades ───────────────────────────────────────────────────────────
  skills: [
    { title: "Linguagens",        items: "C#, TypeScript, JavaScript, SQL" },
    { title: "Back-end",          items: ".NET 8, ASP.NET Core, Entity Framework, Node.js, APIs REST" },
    { title: "Front-end & Mobile", items: "React.js, React Native, Next.js" },
    { title: "Bancos de Dados",   items: "SQL Server, PostgreSQL, SQLite, Prisma ORM" },
    { title: "Ferramentas",       items: "Git, Azure DevOps, Postman, Docker" },
    { title: "Metodologias",      items: "Scrum, Kanban, Microsserviços, TDD (xUnit)" },
  ],

  // ── Experiência ───────────────────────────────────────────────────────────
  experience: [
    {
      role: "Desenvolvedor Full Stack",
      company: "LUDI — Voluntário",
      period: "Set 2025 – jan 2026",
      bullets: [
        "Aplicação web full-stack (TypeScript, React, Node.js) para automatizar análise de documentos, reduzindo o processo em até 50%.",
        "Banco de dados PostgreSQL com Prisma ORM, eliminando uso de planilhas e centralizando o fluxo de informações.",
      ],
    },
    {
      role: "Desenvolvedor Backend",
      company: "Fitbank 450",
      period: "Jul 2022 – Jul 2024",
      bullets: [
        "Desenvolvi e otimizei APIs RESTful para transações financeiras em larga escala.",
        "Migrei 9 aplicações monolíticas para arquitetura de microsserviços, aumentando escalabilidade.",
        "Implementei cobertura de testes unitários em 13 módulos críticos, reduzindo tempo de deployment.",
        "Ambiente ágil (Scrum/Kanban) com Git para versionamento.",
      ],
    },
    {
      role: "Desenvolvedor Full Stack",
      company: "ACAD+ — Voluntário",
      period: "Abr 2023 – Mar 2025",
      bullets: [
        "Desenvolvi 5 telas cruciais para o app Academizer, contribuindo para mais de 1.100 downloads no campus da UFC Russas.",
      ],
    },
  ],

  // ── Projetos ──────────────────────────────────────────────────────────────
  projects: [
    {
      icon: "💸",
      title: "PicPay Simulator",
      description: "Simulador de transações financeiras com autenticação, transferências e regras de negócio em domínio rico.",
      tags: ["C#", ".NET", "Entity Framework", "SQLite"],
      href: "https://github.com/Yanderalves/picpay",
      live: false,
    },
    {
      icon: "🔗",
      title: "URL Shortener API",
      description: "Backend de encurtador de URLs com API RESTful, persistência e redirecionamento eficiente.",
      tags: ["C#", "ASP.NET Core", "Entity Framework", "SQLite"],
      href: "https://github.com/Yanderalves/encurtador_backend",
      live: false,
    },
    {
      icon: "📐",
      title: "Estruturas & Algoritmos",
      description: "Implementações de estruturas de dados e algoritmos clássicos — base sólida em ciência da computação.",
      tags: ["C", "Algoritmos", "Data Structures"],
      href: "https://github.com/Yanderalves/DSA",
      live: false,
    },
    {
      icon: "🍕",
      title: "Pizzaria App",
      description: "Plataforma completa de pizzaria — backend Node.js, painel web em Next.js e app mobile em React Native.",
      tags: ["TypeScript", "Node.js", "Next.js", "React Native"],
      href: "https://github.com/Yanderalves/Pizzaria",
      live: false,
    }
  ],

  // ── Contato ───────────────────────────────────────────────────────────────
  contact: [
    {
      label: "yanderalves@alu.ufc.br",
      href: "mailto:yanderalves@alu.ufc.br",
      icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
    },
    {
      label: "github.com/Yanderalves",
      href: "https://github.com/Yanderalves",
      icon: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`,
    },
    {
      label: "Yander Alves",
      href: "https://www.linkedin.com/in/yanderalves",
      icon: `<svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zm4.943 12.248V6.169H2.542v7.225h2.401zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248-.822 0-1.359.54-1.359 1.248 0 .694.521 1.248 1.327 1.248h.016zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016a5.54 5.54 0 0 1 .016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225h2.4z"/></svg>`,
    },
    {
      label: "+55 85 99617-8341",
      href: "tel:+5585996178341",
      icon: `<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.34 13a19.79 19.79 0 01-3.07-8.67A2 2 0 012.25 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>`,
    },
  ],
};
