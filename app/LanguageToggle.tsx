"use client";

import { useEffect, useRef, useState } from "react";

const translations: Record<string, string> = {
  "Jogos": "Games", "Habilidades": "Skills", "Sobre mim": "About", "Contato": "Contact", "Disponível para projetos": "Available for projects", "Meu principal projeto atualmente": "My main project right now", "Conhecer o NabuLab": "Explore NabuLab",
  "Fechar": "Close", "Navegação principal": "Main navigation", "Selecionar idioma": "Choose language", "Retrato profissional de Danilo Petraglia": "Professional portrait of Danilo Petraglia",
  "Conversar pelo WhatsApp": "Message me on WhatsApp", "Anterior": "Previous", "Próxima": "Next",
  "Conhecer meus projetos": "Explore my work",
  "Game Developer": "Game Developer", "Full Stack Web Developer": "Full Stack Web Developer", "Osasco · SP": "Osasco · Brazil",
  "Crio jogos, sites, aplicações web e experiências digitais completas, unindo programação, identidade visual e atenção à experiência de uso.": "I create games, websites and complete digital experiences, combining programming, visual identity and careful attention to usability.",
  "01 / Sobre mim": "01 / About", "Curiosidade que virou": "Curiosity turned", "ofício": "into a career",
  "Sempre tive interesse por tecnologia e curiosidade para entender como as coisas funcionam. Grande parte do que aprendi começou de forma autodidata, por meio de vídeos, pesquisas e, principalmente, da prática. Ao longo dos anos, explorei diferentes áreas de hardware e software, testando ferramentas, resolvendo problemas e transformando curiosidade em conhecimento técnico.": "I have always been interested in technology and curious about how things work. Much of what I know began through self-directed learning: videos, research and, above all, hands-on practice. Over the years, I explored hardware and software, tested tools, solved problems and turned curiosity into technical knowledge.",
  "Minha relação com os jogos também começou cedo. Além de jogar, sempre tive interesse em observar como cada experiência era construída: suas mecânicas, ambientação, narrativa, sons e formas de interação. Essa paixão me levou ao desenvolvimento de jogos, área em que atuo há aproximadamente três anos, trabalhando principalmente com programação, sistemas e mecânicas de gameplay.": "My relationship with games also began early. Beyond playing them, I was interested in how each experience was built: its mechanics, atmosphere, narrative, sound and interactions. That passion led me to game development, a field I have worked in for approximately three years, primarily focused on programming, systems and gameplay mechanics.",
  "Paralelamente, atuo há cerca de quatro anos com desenvolvimento web. Trabalho na criação de sites institucionais, landing pages, e-commerce e aplicações responsivas, utilizando HTML, CSS e JavaScript, além de WordPress, integrações com APIs e recursos de back-end conforme as necessidades de cada projeto.": "Alongside game development, I have spent around four years building for the web. I create institutional websites, landing pages, e-commerce experiences and responsive applications using HTML, CSS, JavaScript, WordPress, API integrations and back-end resources selected for each project.",
  "Hoje, busco evoluir como desenvolvedor de jogos e desenvolvedor web full stack, contribuindo tanto na construção técnica quanto na definição de soluções claras e funcionais. Meu objetivo é transformar ideias em produtos digitais bem estruturados, com identidade e uma experiência consistente para quem utiliza.": "Today, I am focused on growing as both a game developer and a full-stack web developer. I contribute to technical implementation and clear, functional solutions, turning ideas into well-structured digital products with a distinct identity and a consistent user experience.",
  "Sempre tive interesse por tecnologia e curiosidade para entender como as coisas funcionam. Grande parte do que aprendi começou de forma autodidata, por meio de vídeos, pesquisas e, principalmente, da prática. Ao longo dos anos, explorei diferentes áreas de hardware e software, testando ferramentas, resolvendo problemas e transformando a curiosidade em conhecimento técnico.": "I have always been interested in technology and curious about how things work. Much of what I know began through self-directed learning: videos, research and, above all, hands-on practice. Over the years, I explored hardware and software, tested tools, solved problems and turned curiosity into technical knowledge.",
  "Experiência profissional": "Professional experience", "nov/2024 — ago/2025": "Nov 2024 — Aug 2025",
  "Atuação com moderação de conteúdo e atendimento em alto volume, com média de 700 tickets por dia e desempenho acima de 90% nos indicadores de qualidade.": "High-volume content moderation and support, averaging 700 tickets per day while maintaining quality performance above 90%.",
  "Atuação bilíngue em uma operação de grande volume, com média de aproximadamente 700 tickets por dia e desempenho superior a 90% nos indicadores acompanhados. A experiência fortaleceu minha disciplina, atenção a detalhes e comunicação em português e inglês.": "I worked bilingually in a high-volume operation, handling approximately 700 tickets per day while maintaining performance above 90% across monitored quality indicators. The experience strengthened my discipline, attention to detail and communication skills in both Portuguese and English.",
  "02 / Habilidades": "02 / Skills", "Tecnologias que uso para construir": "Technologies I use to build", "Uma base multidisciplinar para criar jogos, interfaces e aplicações completas — da lógica à publicação.": "A multidisciplinary toolkit for creating games, interfaces and complete applications — from logic to launch.",
  "Linguagens": "Languages", "Back-end e dados": "Back-end & data", "Jogos e experiências": "Games & interactive", "Ferramentas": "Tools",
  "03 / Projetos acadêmicos": "03 / Academic games", "semestre": "semester", "Tecnologias usadas": "Technology", "Minha atuação": "My role", "Desenvolvimento": "Development", "Alcance": "Reach", "Ver no": "View on",
  "Sistema acadêmico da FATEC que propõe, a cada semestre, o desenvolvimento colaborativo de um protótipo jogável.": "FATEC's academic program in which each semester is dedicated to the collaborative development of a playable prototype.",
  "04 / Projeto em destaque": "04 / Featured project", "Aplicação web · JavaScript": "Web application · JavaScript", "Interface atual da aplicação web": "Current web application interface", "Início": "Started", "Agosto de 2026": "August 2026", "Em desenvolvimento constante": "Ongoing development", "Acessar aplicação web": "Open web application",
  "Acessar Pokégotchi": "Open Pokégotchi", "Aplicação web": "Web application", "Geolocalização": "Geolocation", "Projeto disponível em pokegotchi.com.br.": "Available at pokegotchi.com.br.",
  "Projeto individual desenvolvido integralmente por mim, da programação full stack e integrações à construção da interface, identidade visual e publicação.": "Independent project developed entirely by me, from full-stack programming and integrations to interface implementation, visual identity and deployment.",
  "Tela inicial do Pokégotchi com Pikachu e opções para iniciar ou continuar uma jornada": "Pokégotchi home screen featuring Pikachu and options to start or continue a journey",
  "05 / Desenvolvimento web": "05 / Web development", "Produtos digitais pensados": "Digital products designed", "para funcionar e crescer.": "to work and grow.", "Sites institucionais": "Institutional websites", "Aplicações web": "Web applications", "Integração com APIs": "API integrations", "Front-end e back-end": "Front-end & back-end", "Sites responsivos": "Responsive websites", "Aplicações e integrações": "Applications & integrations",
  "Da ideia ao site": "From idea to a website", "pronto para crescer": "built to grow",
  "Desenvolvimento full stack de sites e aplicações para a web, da construção das interfaces à integração de recursos e publicação. Cada projeto é pensado para funcionar bem em computadores e celulares, comunicar com clareza e facilitar a evolução do negócio.": "Full-stack development for websites and web applications, from interface implementation to feature integration and deployment. Each project is designed to work smoothly across desktop and mobile, communicate clearly and support the business as it grows.",
  "Integração de APIs": "API integrations", "Experiência em desenvolvimento web": "Web development experience",
  "Interfaces adaptadas a diferentes telas, com estrutura clara, desempenho e navegação objetiva.": "Interfaces designed for different screen sizes, with clear structure, reliable performance and straightforward navigation.",
  "Estruturação de lojas virtuais, páginas de produtos e jornadas de compra voltadas à conversão.": "Online stores, product pages and purchasing journeys structured with conversion in mind.",
  "Recursos interativos, consumo de APIs e conexão entre interface, dados e regras do projeto.": "Interactive features, API consumption and connections between the interface, data and project rules.",
  "Produto em produção": "Live product", "Estudo orientado por tentativa, correção e evolução": "Learning guided by practice, feedback and progress", "Simulados personalizados": "Custom practice tests", "Correção comentada": "Explained answers", "Revisão de erros": "Mistake review", "Histórico e evolução": "History and progress", "Metas e domínio": "Goals and mastery", "Turmas e atividades": "Classes and assignments",
  "Projeto para cliente · HTML, CSS e JavaScript": "Client project · HTML, CSS and JavaScript", "Acessar o site Lash Laripn": "Open the Lash Laripn website", "Visitar o site": "Visit website",
  "Site institucional para uma profissional de extensão de cílios e design de sobrancelhas em Osasco, com galeria, depoimentos, formulário e integração com WhatsApp.": "An institutional website for an eyelash extension and eyebrow design professional in Osasco, featuring a gallery, testimonials, a form and WhatsApp integration.",
  "Estrutura, interface, implementação responsiva, interações, otimização das imagens e publicação.": "Structure, interface, responsive implementation, interactions, image optimization and deployment.",
  "Plataforma educacional para vestibulares que reúne simulados personalizados, correção comentada, revisão de erros e acompanhamento de desempenho em uma experiência única.": "An educational platform for Brazilian entrance exams that brings custom practice tests, explained answers, mistake review and performance tracking into one experience.",
  "Produto individual desenvolvido de ponta a ponta: estratégia, arquitetura, experiência, interface, autenticação, banco de dados, regras de acesso, assinaturas, testes e publicação.": "Independent product built end to end: strategy, architecture, experience, interface, authentication, database, access rules, subscriptions, testing and deployment.",
  "Aplicação de estudos com simulados, acompanhamento de desempenho e funcionamento offline. O protótipo valida uma ideia própria que pretendo amadurecer futuramente como produto comercial.": "A study application featuring practice tests, performance tracking and offline support. The prototype validates an original idea that I plan to develop into a commercial product in the future.",
  "Projeto individual: estratégia, experiência, interface, programação e arquitetura completa da aplicação.": "Independent project: strategy, user experience, interface, programming and complete application architecture.",
  "Projeto acadêmico": "Academic project", "E-commerce de moda": "Fashion e-commerce", "Ver apresentação": "View presentation", "Download para Windows": "Download for Windows",
  "Plataforma 2D · Ação e aventura · Pixel art": "2D platformer · Action adventure · Pixel art", "Visual novel · Drama · Narrativa": "Visual novel · Drama · Narrative", "Terror psicológico · Exploração · Storytelling": "Psychological horror · Exploration · Storytelling", "Terror psicológico · Espaços liminares · Exploração": "Psychological horror · Liminal spaces · Exploration", "Mistério · Terror · Exploração": "Mystery · Horror · Exploration",
  "Cerca de 5 meses": "Around 5 months", "Média de 20 downloads": "Approx. 20 downloads", "Conclua seu trabalho, faça minigames e permaneça vivo.": "Finish your shift, play minigames and stay alive.",
  "1.743 downloads da demo · 76 downloads da versão paga · 260 wishlists": "1,743 demo downloads · 76 paid-version downloads · 260 wishlists",
  "Informações de desenvolvimento de Emovere": "Emovere development details", "Informações de desenvolvimento de Mimada Sofia": "Mimada Sofia development details", "Informações de desenvolvimento de Don't Be Scared": "Don't Be Scared development details", "Informações de desenvolvimento de Dream": "Dream development details", "Informações de desenvolvimento de Nefrakstein": "Nefrakstein development details",
  "Programação, implementação de sistemas e mecânicas, montagem do projeto na engine e aplicação de level design, interfaces, identidade visual e efeitos sonoros.": "Programming, systems and mechanics, engine implementation, level design, interfaces, visual identity and sound effects.",
  "Pokégotchi é uma aplicação web inspirada em mascotes virtuais, criada a partir do conceito desenvolvido inicialmente no Pokémon Tamagotchi em C#. O projeto transforma a experiência de terminal em uma interface acessível pelo navegador.": "Pokégotchi is a virtual-pet web application based on the concept first developed for Pokémon Tamagotchi in C#. It turns the original terminal experience into an interface available directly in the browser.",
  "Iniciado em agosto de 2026 e em desenvolvimento constante, reúne lógica de estado, interações com o mascote, consumo de APIs e recursos de geolocalização. Novas mecânicas e melhorias são incorporadas continuamente.": "Started in August 2026 and under continuous development, it combines state management, pet interactions, API consumption and geolocation features. New mechanics and improvements are added regularly.",
  "Projeto individual desenvolvido do conceito à publicação: programação, interface, integrações, geolocalização, consumo de API e manutenção contínua.": "Independent project developed from concept to release, including programming, interface design, integrations, geolocation, API consumption and ongoing maintenance.",
  "Aplicação de console · C# · cerca de 5 meses": "Console application · C# · around 5 months", "Projeto individual: programação, lógica, estrutura da aplicação e desenvolvimento completo em C#.": "Independent project: programming, logic, application structure and complete development in C#.",
  "Projeto acadêmico desenvolvido em equipe.": "Academic project developed as a team.",
  "Um jogo de ação e aventura em plataforma 2D ambientado em um mundo pós-apocalíptico. Explore cenários em pixel art, enfrente perigos e avance por um ambiente marcado pelas consequências de um mundo em ruínas.": "A 2D action-adventure platformer set in a post-apocalyptic world. Explore pixel-art environments, face hazards and move through a landscape shaped by the consequences of a fallen world.",
  "Uma visual novel focada na relação entre pai e filha, acompanhando os desafios de um pai de primeira viagem. A história aborda, de forma leve e emocional, as dificuldades, responsabilidades e aprendizados envolvidos na criação de uma criança.": "A visual novel about the relationship between a father and daughter and the challenges of first-time parenthood. The story explores its responsibilities and lessons through a light, emotional perspective.",
  "Um jogo de terror psicológico baseado em exploração e narrativa ambiental. Conclua seu trabalho, participe de minigames e tente permanecer vivo enquanto investiga um condomínio aparentemente vazio. Explore seus corredores, descubra seus segredos e entenda por que restam tão poucos moradores.": "A psychological horror game driven by exploration and environmental storytelling. Finish your shift, take part in minigames and try to stay alive while investigating a seemingly empty condominium and the reasons so few residents remain.",
  "Um jogo de terror psicológico com estética psicodélica e ambientes inspirados em espaços liminares e no conceito de Backrooms. Explore cenários surreais e inquietantes enquanto tenta compreender a estranha realidade ao seu redor.": "A psychological horror game with psychedelic visuals and environments inspired by liminal spaces and the Backrooms. Explore surreal settings while trying to understand the strange reality around you.",
  "Um jogo de mistério e exploração que combina elementos de terror com referências à cultura pop. Investigue uma cidade enigmática, conheça seus habitantes e reúna pistas para desvendar os acontecimentos e segredos escondidos por trás de Nefrakstein.": "A mystery and exploration game combining horror with pop-culture references. Investigate an enigmatic town, meet its residents and gather clues to uncover the events and secrets behind Nefrakstein.",
  "Sistema FATEC para criação semestral de jogos. Cada projeto representa uma etapa da minha formação em Jogos Digitais.": "FATEC's semester-based game development program. Each project represents a stage of my Game Development degree.",
  "Interfaces adaptadas a diferentes telas, com navegação clara, boa hierarquia visual e apresentação objetiva.": "Interfaces designed for different screen sizes, with clear navigation, strong visual hierarchy and focused communication.",
  "Estruturação de vitrines, páginas de produto e jornadas de compra com atenção à organização e conversão.": "Storefronts, product pages and customer journeys structured around organization and conversion.",
  "Recursos interativos, consumo de APIs e organização de front-end e back-end conforme as necessidades do projeto.": "Interactive features, API consumption and front-end and back-end architecture shaped around each project.",
  "Versão original desenvolvida em C# e .NET. Permite adotar um mascote, acompanhar seus atributos e interagir com ações como alimentar, brincar e dormir. O projeto serviu como base conceitual e técnica para o Pokégotchi na web.": "The original version was built with C# and .NET. Players can adopt a pet, monitor its attributes and interact through actions such as feeding, playing and sleeping. It became the conceptual and technical foundation for Pokégotchi on the web.",
  "Projeto de site para uma loja virtual de roupas. Embora não esteja mais publicado, a apresentação registra a proposta visual e a experiência desenvolvida.": "A website concept for an online fashion store. Although it is no longer live, the presentation documents its visual direction and the experience developed.",
  "06 / Contato": "06 / Contact", "Vamos construir": "Let’s build", "algo juntos": "something together", "Voltar ao topo": "Back to top",
  "Desenvolvo aplicações web, sites e jogos, da interface ao banco de dados e à publicação.": "I build web applications, websites and games, from the interface to the database and deployment.",
  "Desenvolvedor web": "Full-stack web",
  "full stack": "and game",
  "e de jogos": "developer",
  "01 / Desenvolvimento web": "01 / Web development",
  "02 / Projeto autoral": "02 / Personal project",
  "03 / Sobre mim": "03 / About",
  "04 / Habilidades": "04 / Skills",
  "05 / Projetos acadêmicos": "05 / Academic games",
  "Em desenvolvimento web, meu principal projeto é o NabuLab, plataforma de simulados em produção com Next.js, TypeScript, Supabase e PostgreSQL. Também desenvolvi o site da Lash Laripn e, desde novembro de 2026, sou sócio da Concept Digital, onde trabalho em sites e sistemas para clientes.": "In web development, my main project is NabuLab, a practice-test platform in production built with Next.js, TypeScript, Supabase and PostgreSQL. I also built the Lash Laripn website and, since November 2026, I have been a partner at Concept Digital, where I work on websites and systems for clients.",
  "Hoje, busco uma posição de desenvolvedor full stack ou front-end júnior. Tenho experiência com uso de IA para desenvolvimento de projetos e continuo estudando jogos, área em que me formei na FATEC em 2026.": "I am looking for a junior full-stack or front-end position. I have experience using AI to develop projects and keep studying games, the field I graduated in at FATEC in 2026.",
  "Experiência anterior": "Previous experience",
  "nov/2026 — atual": "Nov 2026 — present",
  "Sócio e desenvolvedor full stack. Desenvolvi o módulo financeiro do CRM da empresa em Next.js, TypeScript e Supabase e participei dos sites da Metrapack e da Dado Grifes.": "Partner and full-stack developer. I built the finance module of the company's CRM with Next.js, TypeScript and Supabase and contributed to the Metrapack and Dado Grifes websites.",
  "Projeto para cliente · JavaScript e Three.js": "Client project · JavaScript and Three.js",
  "Projeto para cliente · Three.js": "Client project · Three.js",
  "Acessar o site Metrapack": "Open the Metrapack website",
  "Acessar o site Dado Grifes": "Open the Dado Grifes website",
  "Site de uma indústria de filmes plásticos e embalagens, com cena 3D e um montador de especificação que envia o pedido de orçamento pelo WhatsApp.": "Website for a plastic film and packaging manufacturer, with a 3D scene and a specification builder that sends the quote request through WhatsApp.",
  "Vitrine de perfumaria e moda de luxo, com catálogo filtrável, sacola e elementos 3D interativos.": "Storefront for niche perfumes and luxury fashion, with a filterable catalog, shopping bag and interactive 3D elements.",
  "Participei do desenvolvimento pela Concept Digital.": "I contributed to the development through Concept Digital.",
  "Plataforma de simulados para vestibulares, concursos, OAB e CNH, com correção comentada, revisão de erros, acompanhamento de desempenho e área do professor.": "Practice-test platform for Brazilian entrance exams, civil service exams, the bar exam and the driver's license test, with explained answers, mistake review, performance tracking and a teacher area.",
  "Produto individual, desenvolvido com assistência de IA (Claude Code): estratégia, arquitetura, experiência, interface, autenticação, banco de dados, regras de acesso, assinaturas, testes e publicação.": "Independent product, developed with AI assistance (Claude Code): strategy, architecture, experience, interface, authentication, database, access rules, subscriptions, testing and deployment.",
  "matérias": "subjects",
  "questões": "questions",
  "progresso sincronizado": "synced progress",
  "Em destaque": "Featured",
  "Projetos em destaque": "Featured projects",
  "02 / Projeto em destaque": "02 / Featured project",
  "Jogo web autoral · JavaScript": "Original web game · JavaScript",
  "Pokégotchi é um jogo web de mascote virtual com elementos de RPG e coleção, criado a partir do Pokémon Tamagotchi que desenvolvi em C#. O jogador cuida do seu parceiro, batalha contra os líderes de Kanto, captura visitantes no quintal e acompanha o clima real da sua região.": "Pokégotchi is a virtual pet web game with RPG and collection elements, built from the Pokémon Tamagotchi I first made in C#. Players care for their partner, battle the Kanto gym leaders, catch visitors in the yard and follow the real weather in their region.",
  "Todos os sistemas foram criados por mim: necessidades que continuam com o jogo fechado, níveis e evoluções, economia com loja e missões, combate por tipos, dungeon infinita, breeding e eventos. O jogo tem login, save sincronizado na nuvem e já passou por dezenas de atualizações.": "I designed and built every system: needs that keep running while the game is closed, levels and evolutions, an economy with a shop and missions, type-based combat, an endless dungeon, breeding and events. It has accounts, cloud-synced saves and has gone through dozens of updates.",
  "Pokégotchi em números": "Pokégotchi in numbers",
  "espécies para capturar": "species to catch",
  "versões publicadas": "released versions",
  "líderes de ginásio": "gym leaders",
  "Projeto de fã, sem fins comerciais, disponível em pokegotchi.com.br.": "Non-commercial fan project, available at pokegotchi.com.br.",
  "Lançado na Steam": "Released on Steam",
  "downloads da demo": "demo downloads",
  "cópias vendidas": "copies sold",
  "wishlists": "wishlists",
  "Don't Be Scared em números": "Don't Be Scared in numbers"  ,
  "Destaques": "Highlights",
  "Sites": "Websites",
  "02 / Projetos em destaque": "02 / Featured projects",
  "Projetos em": "Featured",
  "destaque": "projects",
  "Os três projetos que melhor mostram o meu trabalho: uma plataforma web em produção, um jogo web autoral cheio de sistemas e um jogo lançado comercialmente na Steam.": "The three projects that best show my work: a web platform in production, an original web game packed with systems and a game commercially released on Steam.",
  "03 / Desenvolvimento web": "03 / Web development",
  "04 / Projetos acadêmicos": "04 / Academic games",
  "05 / Habilidades": "05 / Skills",
  "Sistema acadêmico da FATEC que propõe, a cada semestre, o desenvolvimento colaborativo de um protótipo jogável. O jogo do 3º semestre,": "FATEC's academic program in which each semester is dedicated to the collaborative development of a playable prototype. The 3rd-semester game,",
  ", está entre os projetos em destaque.": ", is one of the featured projects."  ,
  "Onde me encontrar": "Where to find me",
  "Código dos meus projetos": "Source code of my projects",
  "Trajetória e experiência": "Career and experience",
  "Meus jogos para jogar e baixar": "My games to play and download",
  "E-mail": "Email",
  "Contato rápido": "Quick contact"
};

export default function LanguageToggle() {
  const [language, setLanguage] = useState<"pt" | "en">("pt");
  const originals = useRef(new WeakMap<Text, string>());
  const originalAttributes = useRef(new WeakMap<Element, Record<string, string>>());
  const activeLanguage = useRef<"pt" | "en">("pt");
  const applyLanguage = (next: "pt" | "en") => {
    const root = document.querySelector("main"); if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node = walker.nextNode() as Text | null;
    while (node) { const original = originals.current.get(node) ?? node.data; originals.current.set(node, original); const value = original.trim(); const translated = value ? original.replace(value, next === "en" ? translations[value] ?? value : value) : original; if (node.data !== translated) node.data = translated; node = walker.nextNode() as Text | null; }
    root.querySelectorAll("[aria-label], [alt], [title]").forEach(element => {
      const saved = originalAttributes.current.get(element) ?? {};
      (["aria-label", "alt", "title"] as const).forEach(attribute => {
        const current = element.getAttribute(attribute); if (!current) return;
        const original = saved[attribute] ?? current; saved[attribute] = original;
        const translated = next === "en" ? translations[original] ?? original : original; if (current !== translated) element.setAttribute(attribute, translated);
      });
      originalAttributes.current.set(element, saved);
    });
    activeLanguage.current = next;
    document.documentElement.lang = next === "en" ? "en" : "pt-BR";
    window.localStorage.setItem("portfolio-language", next); setLanguage(next);
  };
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("lang");
    if (requested === "en" || (requested !== "pt" && window.localStorage.getItem("portfolio-language") === "en")) queueMicrotask(() => applyLanguage("en"));
    const observer = new MutationObserver(() => { if (activeLanguage.current === "en") queueMicrotask(() => applyLanguage("en")); });
    const root = document.querySelector("main"); if (root) observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);
  return <div className="language-switch" role="group" aria-label="Selecionar idioma"><button type="button" aria-pressed={language === "pt"} onClick={() => applyLanguage("pt")}>PT</button><button type="button" aria-pressed={language === "en"} onClick={() => applyLanguage("en")}>EN</button></div>;
}
