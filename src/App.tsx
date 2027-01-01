import { useState } from "react";

const whatsappUrl =
  "https://wa.me/5511942837525?text=Ol%C3%A1%2C%20quero%20saber%20mais%20sobre%20a%20HubT%C3%A9cnico%20Condominial.";
const phoneLabel = "Entre em contato";
const websiteLabel = "www.hubtecnico.com.br/condominial";
const websiteUrl = "https://www.hubtecnico.com.br/condominial";
const publicBase = import.meta.env.BASE_URL;
const condominiumPhoto = `${publicBase}images/condominio-hero.webp`;
const technicianPhoto = `${publicBase}images/laboratorio-tecnico.webp`;

const iconPaths = {
  building: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16" />
      <path d="M16 8h3a2 2 0 0 1 2 2v11" />
      <path d="M9 7h3M9 11h3M9 15h3M18 12h.01M18 16h.01" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  coins: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v5c0 1.66 3.58 3 8 3 1.13 0 2.2-.1 3.16-.28M4 11v5c0 1.66 3.58 3 8 3 1.28 0 2.48-.12 3.53-.34" />
      <path d="M20 11v7M17 14h6M17 17h6" />
    </>
  ),
  wrench: (
    <>
      <path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18l3 3 5.3-5.3a5 5 0 0 0 6.4-6.4L14 13l-3-3z" />
      <path d="m16 5 3-3 3 3-3 3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  phone: (
    <>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.1 9.88a16 16 0 0 0 6 6l1.26-1.26a2 2 0 0 1 2.11-.45c.9.34 1.83.58 2.79.7a2 2 0 0 1 1.74 2.05Z" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
    </>
  ),
  arrow: (
    <>
      <path d="M7 17 17 7M7 7h10v10" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  close: <path d="m18 6-12 12M6 6l12 12" />,
  message: (
    <>
      <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" />
      <path d="M8 12h.01M12 12h.01M16 12h.01" />
    </>
  ),
};

type IconName = keyof typeof iconPaths;

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Contato", href: "#contato" },
];

const benefits = [
  {
    icon: "coins" as const,
    title: "Sem custo de mão de obra",
    body: "Você paga somente pelos componentes necessários para o reparo.",
  },
  {
    icon: "building" as const,
    title: "Direto no condomínio",
    body: "Assistência dedicada para a rotina dos condomínios residenciais.",
  },
  {
    icon: "wrench" as const,
    title: "Técnicos especializados",
    body: "Profissionais preparados para cuidar dos eletrodomésticos.",
  },
  {
    icon: "clock" as const,
    title: "Sem burocracia",
    body: "Um caminho simples para solicitar atendimento e esclarecer dúvidas.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <a className="skip-link sr-only focus:not-sr-only" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#inicio" aria-label="HubTécnico Condominial — início">
            <picture>
              <source
                media="(min-width: 761px)"
                srcSet={`${import.meta.env.BASE_URL}images/logo.png`}
              />
              <img
                src={`${import.meta.env.BASE_URL}images/logo-simbolo.png`}
                alt="HubTécnico Condominial"
                className="logo-img"
              />
            </picture>         
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={23} />
          </button>

          <nav
            className={`primary-nav${menuOpen ? " is-open" : ""}`}
            id="primary-navigation"
            aria-label="Navegação principal"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-contact" href={whatsappUrl} target="_blank" rel="noreferrer">
            <Icon name="message" size={25} />
            <span>{phoneLabel}</span>
          </a>
        </div>
      </header>

      <main id="conteudo">
        <section className="hero-section" id="inicio" aria-labelledby="hero-title">
          <div className="shell hero-grid">
            <div className="hero-visual">
              <img
                className="condo-photo"
                src={condominiumPhoto}
                alt="Condomínio residencial com torres, jardins e áreas comuns"
                fetchPriority="high"
              />
              <div className="photo-shade" aria-hidden="true" />
              <svg className="circuit-overlay" viewBox="0 0 640 560" fill="none" aria-hidden="true">
                <path d="M330 68h125v64h110M308 105h81v94h155M363 274h106v-68h90M313 339h146v63h112M386 443h86v-30h110" />
                <path d="M371 91h45M359 324h61M468 166h54M482 385h72" />
                <circle cx="565" cy="132" r="5" />
                <circle cx="544" cy="199" r="5" />
                <circle cx="559" cy="206" r="5" />
                <circle cx="571" cy="402" r="5" />
                <circle cx="582" cy="443" r="5" />
              </svg>
              <div className="photo-caption">
                <span className="caption-kicker">Atendimento pensado para</span>
                <strong>o seu condomínio</strong>
              </div>
              <div className="technician-orbit">
                <img
                  src={technicianPhoto}
                  alt="Imagem ilustrativa de um técnico reparando uma máquina de lavar em oficina"
                  loading="lazy"
                />
                <span className="orbit-dot orbit-dot-one" aria-hidden="true" />
                <span className="orbit-dot orbit-dot-two" aria-hidden="true" />
              </div>
              <div className="labor-card">
                <span>Mão de obra</span>
                <strong>R$ 0,00</strong>
              </div>
            </div>

            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-dot" /> Exclusivo para condomínios residenciais</p>
              <h1 id="hero-title">Assistência Técnica sem pagar por mão de obra</h1>
              <p className="hero-saving">Economia de até <strong>90%</strong></p>
              <p className="hero-description">
                Manutenção de eletrodomésticos sem burocracia, com baixo custo e técnicos especializados — direto no seu condomínio.
              </p>

              <ul className="hero-points" aria-label="Diferenciais do serviço">
                <li><span className="check-badge"><Icon name="check" size={15} /></span> Mão de obra sem custo: pague apenas os componentes</li>
                <li><span className="check-badge"><Icon name="check" size={15} /></span> Técnicos especializados no seu condomínio</li>
                <li><span className="check-badge"><Icon name="check" size={15} /></span> Atendimento direto, sem burocracia</li>
              </ul>

              <a className="button button-primary hero-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
                Entre em contato e saiba mais!
                <Icon name="arrow" size={18} />
              </a>

              <div className="hero-contact-links">
                <a href="tel:+5511942837525"><Icon name="phone" size={17} /> {phoneLabel}</a>
                <a href={websiteUrl} target="_blank" rel="noreferrer"><Icon name="globe" size={17} /> {websiteLabel}</a>
              </div>
            </div>
          </div>
          <div className="hero-bottom-line" aria-hidden="true" />
        </section>

        <section className="benefit-ribbon" aria-label="Resumo dos benefícios">
          <div className="shell ribbon-inner">
            <span><Icon name="check" size={16} /> Assistência dedicada</span>
            <span><Icon name="check" size={16} /> Sem cobrança de mão de obra</span>
            <span><Icon name="check" size={16} /> Você paga os componentes</span>
            <span><Icon name="check" size={16} /> Economia de até 90%</span>
          </div>
        </section>

        <section className="section how-section" id="como-funciona" aria-labelledby="how-title">
          <div className="shell">
            <div className="section-heading">
              <p className="section-kicker">Simples do começo ao fim</p>
              <h2 id="how-title">Manutenção sem complicação</h2>
              <p>Uma forma mais acessível de cuidar dos eletrodomésticos do seu condomínio.</p>
            </div>
            <div className="steps-grid">
              <article className="step-card">
                <span className="step-number">01</span>
                <div className="step-icon"><Icon name="message" size={24} /></div>
                <h3>Entre em contato</h3>
                <p>Fale com a equipe e conte o que precisa de manutenção.</p>
              </article>
              <article className="step-card">
                <span className="step-number">02</span>
                <div className="step-icon"><Icon name="wrench" size={24} /></div>
                <h3>Receba atendimento técnico</h3>
                <p>Um técnico especializado avalia o eletrodoméstico no condomínio.</p>
              </article>
              <article className="step-card">
                <span className="step-number">03</span>
                <div className="step-icon"><Icon name="coins" size={24} /></div>
                <h3>Pague apenas os componentes</h3>
                <p>A mão de obra não é cobrada. Você paga somente as peças necessárias.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="value-section" id="diferenciais" aria-labelledby="value-title">
          <div className="shell value-layout">
            <div className="value-copy">
              <p className="section-kicker section-kicker-light">Um modelo mais econômico</p>
              <h2 id="value-title">Cuidado técnico com um custo mais leve para o condomínio.</h2>
              <p>Na HubTécnico Condominial, a mão de obra não tem custo para o cliente. Você paga somente os componentes usados no reparo — um jeito mais claro e acessível de manter os eletrodomésticos funcionando.</p>
              <a className="text-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                Converse com nossa equipe <Icon name="arrow" size={17} />
              </a>
            </div>
            <div className="cost-card" aria-label="Modelo de cobrança">
              <div className="cost-card-heading">
                <span className="cost-icon"><Icon name="coins" size={21} /></span>
                <div><span>Um modelo transparente</span><strong>Você paga só pelos componentes</strong></div>
              </div>
              <div className="cost-row">
                <span>Mão de obra</span>
                <strong className="cost-free">Sem cobrança</strong>
              </div>
              <div className="cost-row">
                <span>Componentes necessários</span>
                <strong>Você paga apenas as peças</strong>
              </div>
              <div className="saving-stamp"><strong>Até 90%</strong><span>de economia</span></div>
              <p className="cost-note">A economia pode variar conforme o serviço e os componentes necessários.</p>
            </div>
          </div>
        </section>

        <section className="section benefits-section" id="beneficios" aria-labelledby="benefits-title">
          <div className="shell">
            <div className="section-heading section-heading-left">
              <p className="section-kicker">Mais praticidade no dia a dia</p>
              <h2 id="benefits-title">Uma assistência feita para a rotina condominial</h2>
              <p>Profissionalismo e clareza, com uma proposta simples: pagar pelo que é necessário para o reparo.</p>
            </div>
            <div className="benefit-cards">
              {benefits.map((benefit, index) => (
                <article className="benefit-card" key={benefit.title}>
                  <div className={`benefit-icon benefit-icon-${index + 1}`}><Icon name={benefit.icon} size={24} /></div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato" aria-labelledby="contact-title">
          <div className="contact-circuit" aria-hidden="true" />
          <div className="shell contact-inner">
            <div>
              <p className="section-kicker section-kicker-light">Fale com a HubTécnico</p>
              <h2 id="contact-title">Seu condomínio pode economizar na próxima manutenção.</h2>
              <p>Entre em contato e saiba mais sobre a assistência técnica dedicada.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href={whatsappUrl} target="_blank" rel="noreferrer">
                Entre em contato e saiba mais! <Icon name="arrow" size={18} />
              </a>
              <a className="contact-phone" href="tel:+5511942837525"><Icon name="phone" size={18} /> {phoneLabel}</a>
              <a className="contact-site" href={websiteUrl} target="_blank" rel="noreferrer">{websiteLabel}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <a className="footer-brand" href="#inicio"><strong>HubTécnico</strong> <span>Condominial</span></a>
          <p>Assistência técnica de eletrodomésticos para condomínios residenciais.</p>
          <a href="#inicio" className="back-to-top">Voltar ao início ↑</a>
        </div>
        <div className="shell footer-legal">
          <span>© {new Date().getFullYear()} HubTécnico Condominial.</span>
          <span>Manutenção sem cobrança de mão de obra.</span>
        </div>
      </footer>
    </>
  );
}

export default App;
