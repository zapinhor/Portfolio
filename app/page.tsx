import GameCarousel from "./GameCarousel";
import MobileNav from "./MobileNav";
import ScrollReveal from "./ScrollReveal";
import LanguageToggle from "./LanguageToggle";
import SkillsSection from "./SkillsSection";
import FisioPrototype from "./FisioPrototype";

const asset = (path: string) => `/Portfolio${path.startsWith("/games/") ? path.replace(/\.png$/, ".webp") : path}`;

const smaugProjects = [
  {
    semester: "01",
    title: "Emovere",
    kind: "Plataforma 2D · Ação e aventura · Pixel art",
    stack: "Construct 3",
    description: "Um jogo de ação e aventura em plataforma 2D ambientado em um mundo pós-apocalíptico. Explore cenários em pixel art, enfrente perigos e avance por um ambiente marcado pelas consequências de um mundo em ruínas.",
    href: "https://zapinhor.itch.io/emovere",
    platform: "itch.io",
    duration: "Cerca de 5 meses",
    metrics: "Média de 20 downloads",
    images: [asset("/games/emovere/image.png"), asset("/games/emovere/2image.png"), asset("/games/emovere/3image.png"), asset("/games/emovere/4image.png")],
  },
  {
    semester: "02",
    title: "Mimada Sofia",
    kind: "Visual novel · Drama · Narrativa",
    stack: "Ren'Py · Python",
    description: "Uma visual novel focada na relação entre pai e filha, acompanhando os desafios de um pai de primeira viagem. A história aborda, de forma leve e emocional, as dificuldades, responsabilidades e aprendizados envolvidos na criação de uma criança.",
    href: "https://zapinhor.itch.io/mimada-sofia",
    platform: "itch.io",
    duration: "Cerca de 5 meses",
    metrics: "Média de 20 downloads",
    images: [asset("/games/mimada-sofia/image.png"), asset("/games/mimada-sofia/2image.png"), asset("/games/mimada-sofia/3image.png"), asset("/games/mimada-sofia/4image.png"), asset("/games/mimada-sofia/5image.png"), asset("/games/mimada-sofia/6image.png")],
  },
  {
    semester: "03",
    title: "Don't Be Scared",
    kind: "Terror psicológico · Exploração · Storytelling",
    stack: "Unity · C#",
    description: "Um jogo de terror psicológico baseado em exploração e narrativa ambiental. Conclua seu trabalho, participe de minigames e tente permanecer vivo enquanto investiga um condomínio aparentemente vazio. Explore seus corredores, descubra seus segredos e entenda por que restam tão poucos moradores.",
    href: "https://store.steampowered.com/app/3226550/Dont_Be_Scared__Episode_1_The_Lost_Soul/",
    platform: "Steam",
    duration: "Cerca de 5 meses",
    metrics: "1.743 downloads da demo · 76 downloads da versão paga · 260 wishlists",
    callout: "Conclua seu trabalho, faça minigames e permaneça vivo.",
    featured: true,
    stats: [[1743, "downloads da demo"], [76, "cópias vendidas"], [260, "wishlists"]] as [number, string][],
    images: Array.from({ length: 10 }, (_, index) => asset(`/games/dont-be-scared/${index + 1}.webp`)),
    video: { src: asset("/games/dont-be-scared/trailer.mp4"), poster: asset("/games/dont-be-scared/trailer-poster.webp") },
  },
  {
    semester: "04",
    title: "Dream",
    kind: "Terror psicológico · Espaços liminares · Exploração",
    stack: "Unreal Engine 5 · Blueprints",
    description: "Um jogo de terror psicológico com estética psicodélica e ambientes inspirados em espaços liminares e no conceito de Backrooms. Explore cenários surreais e inquietantes enquanto tenta compreender a estranha realidade ao seu redor.",
    href: "https://zapinhor.itch.io/dream",
    platform: "itch.io",
    duration: "Cerca de 5 meses",
    metrics: "Média de 20 downloads",
    images: [asset("/games/dream/1.png"), asset("/games/dream/2.png"), asset("/games/dream/3.png"), asset("/games/dream/4.png")],
  },
  {
    semester: "05—06",
    title: "Nefrakstein",
    kind: "Mistério · Terror · Exploração",
    stack: "Unity · C#",
    description: "Um jogo de mistério e exploração que combina elementos de terror com referências à cultura pop. Investigue uma cidade enigmática, conheça seus habitantes e reúna pistas para desvendar os acontecimentos e segredos escondidos por trás de Nefrakstein.",
    href: "https://zapinhor.itch.io/nefrakstein",
    platform: "itch.io",
    duration: "Cerca de 5 meses",
    metrics: "30 downloads",
    images: [asset("/games/nefrakstein/1.png"), asset("/games/nefrakstein/2.png"), asset("/games/nefrakstein/3.png"), asset("/games/nefrakstein/4.png")],
  },
];

const gameRole = "Programação, implementação de sistemas e mecânicas, montagem do projeto na engine e aplicação de level design, interfaces, identidade visual e efeitos sonoros.";

function Icon({ name }: { name: "github" | "linkedin" | "itchio" | "email" | "whatsapp" }) {
  return <span className={`icon icon-${name}`} aria-hidden="true" />;
}

const profileLinks = [
  { name: "github" as const, label: "GitHub", handle: "github.com/zapinhor", note: "Código dos meus projetos", href: "https://github.com/zapinhor" },
  { name: "linkedin" as const, label: "LinkedIn", handle: "in/danilopetraglia", note: "Trajetória e experiência", href: "https://www.linkedin.com/in/danilopetraglia/" },
  { name: "itchio" as const, label: "itch.io", handle: "zapinhor.itch.io", note: "Meus jogos para jogar e baixar", href: "https://zapinhor.itch.io/" },
];

function Arrow() {
  return <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" /></svg>;
}

function GameEntry({ project }: { project: (typeof smaugProjects)[number] }) {
  return (

            <article className={`project-entry compact${project.featured ? " is-featured" : ""}`} id={project.featured ? "dont-be-scared" : undefined} data-reveal>
              {project.featured && <p className="featured-badge"><span>Em destaque</span> Lançado na Steam</p>}
              <div className="compact-project-heading">
                <div className="semester"><span>{project.semester}</span><small>semestre</small></div>
                <div className="project-name"><h3>{project.title}</h3><p>{project.kind}</p></div>
                <a href={project.href} target="_blank" rel="noreferrer">Ver no {project.platform} <Arrow /></a>
              </div>
              <div className="compact-project-body">
                <GameCarousel title={project.title} images={project.images} video={project.video} />
                <div className="compact-project-copy">
                  {project.callout && <p className="project-callout">“{project.callout}”</p>}
                  <p>{project.description}</p>
                </div>
              </div>
              <div className="compact-project-stack"><span>Tecnologias usadas</span><strong>{project.stack}</strong></div>
              <div className="project-role"><small>Minha atuação</small><p>{gameRole}</p></div>
              <div className="project-facts" aria-label={`Informações de desenvolvimento de ${project.title}`}>
                <span><small>Desenvolvimento</small><strong>{project.duration}</strong></span>
                {!project.stats && <span><small>Alcance</small><strong>{project.metrics}</strong></span>}
              </div>
              {project.stats && <div className="featured-stats game-stats" aria-label={`${project.title} em números`}>{project.stats.map(([value, label]) => <span key={label}><strong data-count={value}>{value.toLocaleString("pt-BR")}</strong><small>{label}</small></span>)}</div>}
            </article>
  );
}

export default function Home() {
  return (
    <main>
      <ScrollReveal />
      <div className="scroll-progress" aria-hidden="true" />
      <header className="header">
        <a className="name brand-name" href="#inicio" aria-label="Danilo Petraglia — início"><img src={asset("/brand/logo-horizontal-dark.svg")} alt="Danilo Petraglia" /></a>
        <nav aria-label="Navegação principal">
          <a href="#sobre">Sobre mim</a>
          <a href="#destaques">Destaques</a>
          <a href="#web">Sites</a>
          <a href="#smaug">Jogos</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#contato">Contato</a>
        </nav>
        <div className="header-actions"><LanguageToggle /><a className="availability" href="https://wa.me/5511997396671" target="_blank" rel="noreferrer"><span /> Disponível para projetos</a></div>
        <MobileNav />
      </header>

      <section className="hero" id="inicio">
        <div className="hero-meta"><span>Full Stack Web Developer</span><span>Game Developer</span><span>Osasco · SP</span></div>
        <div className="hero-brand-mark" aria-hidden="true"><img src={asset("/brand/symbol-pink.svg")} alt="" /></div>
        <h1><span className="line"><span className="line-inner">Desenvolvedor web</span></span><span className="line"><span className="line-inner"><span>full stack</span> e de jogos</span></span></h1>
        <div className="hero-bottom">
          <div className="hero-copy">
            <p>Desenvolvo aplicações web, sites e jogos, da interface ao banco de dados e à publicação.</p>
            <div className="hero-featured" aria-label="Projetos em destaque"><small>Em destaque</small><a href="#nabulab">NabuLab</a><a href="#pokegotchi">Pokégotchi</a><a href="#dont-be-scared">Don&apos;t Be Scared</a></div>
          </div>
          <a className="circle-link" href="#web" aria-label="Conhecer meus projetos">↓</a>
        </div>
      </section>

      <section className="intro" id="sobre" data-reveal>
        <p className="label">01 / Sobre mim</p>
        <div className="intro-content">
          <figure className="about-portrait" data-reveal="left"><img src={asset("/brand/danilo-petraglia-brand.png")} alt="Retrato profissional de Danilo Petraglia" /></figure>
          <div className="about-main" data-reveal="right">
          <h2>Curiosidade que virou<br />ofício</h2>
          <div className="intro-copy" data-reveal="right">
            <p>Sempre tive interesse por tecnologia e curiosidade para entender como as coisas funcionam. Grande parte do que aprendi começou de forma autodidata, por meio de vídeos, pesquisas e, principalmente, da prática. Ao longo dos anos, explorei diferentes áreas de hardware e software, testando ferramentas, resolvendo problemas e transformando a curiosidade em conhecimento técnico.</p>
            <p>Minha relação com os jogos também começou cedo. Além de jogar, sempre tive interesse em observar como cada experiência era construída: suas mecânicas, ambientação, narrativa, sons e formas de interação. Essa paixão me levou ao desenvolvimento de jogos, área em que atuo há aproximadamente três anos, trabalhando principalmente com programação, sistemas e mecânicas de gameplay.</p>
            <p>Em desenvolvimento web, meu principal projeto é o NabuLab, plataforma de simulados em produção com Next.js, TypeScript, Supabase e PostgreSQL. Também desenvolvi o site da Lash Laripn e, desde novembro de 2026, sou sócio da Concept Digital, onde trabalho em sites e sistemas para clientes.</p>
            <p>Hoje, busco uma posição de desenvolvedor full stack ou front-end júnior. Tenho experiência com uso de IA para desenvolvimento de projetos e continuo estudando jogos, área em que me formei na FATEC em 2026.</p>
          </div>
          </div>
        </div>
        <aside className="experience-note" data-reveal>
          <span>Experiência profissional</span>
          <div><strong>Concept Digital</strong><small>nov/2026 — atual</small></div>
          <p>Sócio e desenvolvedor full stack. Desenvolvi o módulo financeiro do CRM da empresa em Next.js, TypeScript e Supabase e participei dos sites da Metrapack e da Dado Grifes.</p>
        </aside>
        <aside className="experience-note" data-reveal>
          <span>Experiência anterior</span>
          <div><strong>Teleperformance</strong><small>nov/2024 — ago/2025</small></div>
          <p>Atuação bilíngue em uma operação de grande volume, com média de aproximadamente 700 tickets por dia e desempenho superior a 90% nos indicadores acompanhados. A experiência fortaleceu minha disciplina, atenção a detalhes e comunicação em português e inglês.</p>
        </aside>
        <div className="profile-links" data-reveal>
          <p className="profile-links-title">Onde me encontrar</p>
          <div className="profile-links-grid">
            {profileLinks.map((link) => (
              <a className="profile-link" href={link.href} target="_blank" rel="noreferrer" key={link.name}>
                <Icon name={link.name} />
                <span><strong>{link.label}</strong><small>{link.handle}</small><em>{link.note}</em></span>
                <Arrow />
              </a>
            ))}
          </div>
          <div className="contact-strip">
            <a className="contact-pill whatsapp-pill" href="https://wa.me/5511997396671" target="_blank" rel="noreferrer"><Icon name="whatsapp" /><span><small>WhatsApp</small><strong>(11) 99739-6671</strong></span></a>
            <a className="contact-pill email-pill" href="mailto:contatodanilohp@gmail.com"><Icon name="email" /><span><small>E-mail</small><strong>contatodanilohp@gmail.com</strong></span></a>
          </div>
        </div>
      </section>

      <section className="web-section highlights-section" id="destaques">
        <p className="label">02 / Projetos em destaque</p>
        <div className="web-content" data-reveal>
          <h2>Projetos em<br />destaque</h2>
          <div><p>Os três projetos que melhor mostram o meu trabalho: uma plataforma web em produção, um jogo web autoral cheio de sistemas e um jogo lançado comercialmente na Steam.</p><div className="highlights-index"><a href="#nabulab"><small>01</small>NabuLab</a><a href="#pokegotchi"><small>02</small>Pokégotchi</a><a href="#dont-be-scared"><small>03</small>Don&apos;t Be Scared</a></div></div>
        </div>
        <FisioPrototype />
      </section>

      <section className="featured-project" id="pokegotchi" data-reveal>
        <div className="featured-heading">
          <p className="label">Em destaque</p>
          <div>
            <span className="featured-kicker">Jogo web autoral · JavaScript</span>
            <h2>Pokégotchi</h2>
          </div>
        </div>
        <div className="featured-grid">
          <figure className="featured-visual" data-reveal="mask">
            <img src={asset("/pokegotchi.png")} alt="Tela inicial do Pokégotchi com Pikachu e opções para iniciar ou continuar uma jornada" loading="lazy" decoding="async" />
            <figcaption>Interface atual da aplicação web</figcaption>
          </figure>
          <div className="featured-copy" data-reveal="right">
            <p>Pokégotchi é um jogo web de mascote virtual com elementos de RPG e coleção, criado a partir do Pokémon Tamagotchi que desenvolvi em C#. O jogador cuida do seu parceiro, batalha contra os líderes de Kanto, captura visitantes no quintal e acompanha o clima real da sua região.</p>
            <p>Todos os sistemas foram criados por mim: necessidades que continuam com o jogo fechado, níveis e evoluções, economia com loja e missões, combate por tipos, dungeon infinita, breeding e eventos. O jogo tem login, save sincronizado na nuvem e já passou por dezenas de atualizações.</p>
            <div className="featured-stats" aria-label="Pokégotchi em números"><span><strong data-count="1025">1.025</strong><small>espécies para capturar</small></span><span><strong data-count="46">46</strong><small>versões publicadas</small></span><span><strong data-count="8">8</strong><small>líderes de ginásio</small></span></div>
            <div className="featured-tags" aria-label="Tecnologias e recursos"><span>JavaScript</span><span>HTML</span><span>CSS</span><span>Supabase</span><span>PokéAPI</span><span>Geolocalização</span></div>
            <div className="featured-facts"><span><small>Início</small><strong>Agosto de 2026</strong></span><span><small>Status</small><strong>Em desenvolvimento constante</strong></span></div>
            <div className="featured-role"><small>Minha atuação</small><p>Projeto individual desenvolvido integralmente por mim, da programação full stack e integrações à construção da interface, identidade visual e publicação.</p></div>
            <a className="download-button" href="https://pokegotchi.com.br" target="_blank" rel="noreferrer">Acessar Pokégotchi <span>Aplicação web</span></a>
            <small>Projeto de fã, sem fins comerciais, disponível em pokegotchi.com.br.</small>
          </div>
        </div>
      </section>

      <section className="smaug featured-game">
        <div className="project-list">
          {smaugProjects.filter((project) => project.featured).map((project) => <GameEntry project={project} key={project.title} />)}
        </div>
      </section>

      <section className="web-section" id="web" data-reveal>
        <p className="label">03 / Desenvolvimento web</p>
        <div className="web-content" data-reveal>
          <h2>Da ideia ao site<br />pronto para crescer</h2>
          <div><p>Desenvolvimento full stack de sites e aplicações para a web, da construção das interfaces à integração de recursos e publicação. Cada projeto é pensado para funcionar bem em computadores e celulares, comunicar com clareza e facilitar a evolução do negócio.</p><div className="web-stack"><span>Sites institucionais</span><span>Landing pages</span><span>E-commerce</span><span>Aplicações web</span><span>Integração de APIs</span><span>Front-end e back-end</span></div></div>
        </div>
        <div className="web-services" aria-label="Experiência em desenvolvimento web" data-reveal>
          <span><small>01</small><strong>Sites responsivos</strong><p>Interfaces adaptadas a diferentes telas, com estrutura clara, desempenho e navegação objetiva.</p></span>
          <span><small>02</small><strong>E-commerce</strong><p>Estruturação de lojas virtuais, páginas de produtos e jornadas de compra voltadas à conversão.</p></span>
          <span><small>03</small><strong>Aplicações e integrações</strong><p>Recursos interativos, consumo de APIs e conexão entre interface, dados e regras do projeto.</p></span>
        </div>
        <a className="web-project featured-web" id="metrapack" href="https://metrapack.vercel.app/" target="_blank" rel="noreferrer" aria-label="Acessar o site Metrapack" data-reveal>
          <div><span>Projeto para cliente · JavaScript e Three.js</span><h3>Metrapack</h3></div>
          <div className="web-project-copy"><p>Site de uma indústria de filmes plásticos e embalagens, com cena 3D e um montador de especificação que envia o pedido de orçamento pelo WhatsApp.</p><p className="role-summary"><small>Minha atuação</small> Participei do desenvolvimento pela Concept Digital.</p></div>
          <strong>Visitar o site <Arrow /></strong>
        </a>
        <a className="web-project featured-web" id="dado-grifes" href="https://dado-grifes-sigma.vercel.app/" target="_blank" rel="noreferrer" aria-label="Acessar o site Dado Grifes" data-reveal>
          <div><span>Projeto para cliente · Three.js</span><h3>Dado Grifes</h3></div>
          <div className="web-project-copy"><p>Vitrine de perfumaria e moda de luxo, com catálogo filtrável, sacola e elementos 3D interativos.</p><p className="role-summary"><small>Minha atuação</small> Participei do desenvolvimento pela Concept Digital.</p></div>
          <strong>Visitar o site <Arrow /></strong>
        </a>
        <a className="web-project featured-web" id="lash-laripn" href="https://lash-laripn.github.io/Lash-Laripn/" target="_blank" rel="noreferrer" aria-label="Acessar o site Lash Laripn" data-reveal>
          <div><span>Projeto para cliente · HTML, CSS e JavaScript</span><h3>Lash Laripn</h3></div>
          <div className="web-project-copy"><p>Site institucional para uma profissional de extensão de cílios e design de sobrancelhas em Osasco, com galeria, depoimentos, formulário e integração com WhatsApp.</p><p className="role-summary"><small>Minha atuação</small> Estrutura, interface, implementação responsiva, interações, otimização das imagens e publicação.</p></div>
          <strong>Visitar o site <Arrow /></strong>
        </a>
        <a className="web-project featured-web" href="https://drive.google.com/file/d/1pybqrFdF97QAyaLOGlf2yHx1GyXW3GKI/view?usp=sharing" target="_blank" rel="noreferrer" aria-label="Baixar o Pokémon Tamagotchi para Windows" data-reveal>
          <div><span>Aplicação de console · C# · cerca de 5 meses</span><h3>Pokémon Tamagotchi</h3></div>
          <div className="web-project-copy"><p>Versão original desenvolvida em C# e .NET. Permite adotar um mascote, acompanhar seus atributos e interagir com ações como alimentar, brincar e dormir. O projeto serviu como base conceitual e técnica para o Pokégotchi na web.</p><p className="role-summary"><small>Minha atuação</small> Projeto individual: programação, lógica, estrutura da aplicação e desenvolvimento completo em C#.</p></div>
          <strong>Download para Windows <Arrow /></strong>
        </a>
        <a className="web-project secondary-web" href="https://www.canva.com/design/DAFT1FEBIFU/opW7u-kxTWT3RjzeynqKUA/view" target="_blank" rel="noreferrer" aria-label="Abrir apresentação do projeto acadêmico de e-commerce no Canva" data-reveal>
          <div><span>Projeto acadêmico</span><h3>E-commerce de moda</h3></div>
          <div className="web-project-copy"><p>Projeto de site para uma loja virtual de roupas. Embora não esteja mais publicado, a apresentação registra a proposta visual e a experiência desenvolvida.</p><p className="role-summary"><small>Minha atuação</small> Projeto acadêmico desenvolvido em equipe.</p></div>
          <strong>Ver apresentação <Arrow /></strong>
        </a>
      </section>

      <section className="smaug" id="smaug">
        <div className="section-title" data-reveal>
          <p className="label">04 / Projetos acadêmicos</p>
          <h2>SMAUG</h2>
          <p className="smaug-description">Sistema acadêmico da FATEC que propõe, a cada semestre, o desenvolvimento colaborativo de um protótipo jogável. O jogo do 3º semestre, <a href="#dont-be-scared">Don&apos;t Be Scared</a>, está entre os projetos em destaque.</p>
        </div>

        <div className="project-list">
          {smaugProjects.filter((project) => !project.featured).map((project) => <GameEntry project={project} key={project.title} />)}
        </div>
      </section>

      <SkillsSection />

      <section className="contact" id="contato" data-reveal>
        <p className="label">06 / Contato</p>
        <h2>Vamos construir<br />algo juntos</h2>
        <div className="contact-actions">
          <a className="email" href="mailto:contatodanilohp@gmail.com"><Icon name="email" />contatodanilohp@gmail.com <Arrow /></a>
          <a className="whatsapp" href="https://wa.me/5511997396671" target="_blank" rel="noreferrer"><Icon name="whatsapp" /><span>WhatsApp</span><strong>(11) 99739-6671</strong><Arrow /></a>
        </div>
        <div className="links">
          {profileLinks.map((link) => <a href={link.href} target="_blank" rel="noreferrer" key={link.name}><Icon name={link.name} />{link.label} <Arrow /></a>)}
        </div>
      </section>

      <div className="contact-dock" aria-label="Contato rápido">
        <a href="https://wa.me/5511997396671" target="_blank" rel="noreferrer" className="dock-whatsapp"><Icon name="whatsapp" /><span>WhatsApp</span></a>
        <a href="mailto:contatodanilohp@gmail.com" className="dock-email"><Icon name="email" /><span>E-mail</span></a>
      </div>

      <footer><img className="footer-signature" src={asset("/brand/signature-white.svg")} alt="Danilo Petraglia" /><span>Full Stack Web Developer & Game Developer</span><a href="#inicio">Voltar ao topo ↑</a></footer>
    </main>
  );
}
