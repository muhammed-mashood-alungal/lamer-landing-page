import { site, whatsappLink, fullAddress } from "../lib/site";
import { Loader, HeaderShell, RevealObserver, OpenStatus, MapEmbed } from "../components/Client";
import {
  WhatsAppIcon,
  InstagramIcon,
  FacebookIcon,
  StarIcon,
  GroupIcon,
  PhoneIcon,
  PinIcon,
  ClockIcon,
  ArrowIcon,
} from "../components/Icons";

const nav = [
  { href: "#about", label: "About" },
  { href: "#collection", label: "Collection" },
  { href: "#connect", label: "Connect" },
  { href: "#visit", label: "Visit" },
];

function Waves() {
  return (
    <div className="waves" aria-hidden>
      {[0, 1, 2].map((i) => (
        <svg key={i} className={`wave wave--${i}`} viewBox="0 0 2400 200" preserveAspectRatio="none">
          <path d="M0 100 Q 300 30 600 100 T 1200 100 T 1800 100 T 2400 100 V200 H0Z" />
        </svg>
      ))}
    </div>
  );
}

type Card = {
  key: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  icon: React.ReactNode;
};

export default function Home() {
  const cards: Card[] = [
    {
      key: "whatsapp",
      title: "Chat on WhatsApp",
      text: "Ask about sizes, colours or new arrivals. We reply quickly.",
      href: whatsappLink(),
      cta: "Start a chat",
      icon: <WhatsAppIcon />,
    },
    {
      key: "group",
      title: "WhatsApp group",
      text: "Be the first to see new stock and special offers.",
      href: site.social.whatsappGroup,
      cta: "Join the group",
      icon: <GroupIcon />,
    },
    {
      key: "instagram",
      title: "Instagram",
      text: `Follow ${site.social.instagramHandle} for daily looks and arrivals.`,
      href: site.social.instagram,
      cta: "Follow us",
      icon: <InstagramIcon />,
    },
    {
      key: "facebook",
      title: "Facebook",
      text: "Updates, offers and shop news.",
      href: site.social.facebook,
      cta: "Visit page",
      icon: <FacebookIcon />,
    },
    {
      key: "reviews",
      title: "Google reviews",
      text: "Loved your visit? Tell others about La Mer.",
      href: site.social.googleReviews,
      cta: "Write a review",
      icon: <StarIcon />,
    },
  ];

  return (
    <>
      <Loader />
      <RevealObserver />

      <HeaderShell>
        <div className="container header__row">
          <a href="#top" className="header__brand" aria-label="La Mer — Women's Villa, home">
            <span className="logo-mask header__logo" />
          </a>
          <nav className="header__nav" aria-label="Main">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="btn btn--small" href={whatsappLink()} target="_blank" rel="noopener">
            <WhatsAppIcon size={16} /> Chat
          </a>
        </div>
      </HeaderShell>

      <main id="top">
        {/* ---------- HERO ---------- */}
        <section className="hero" aria-labelledby="hero-title">
          <Waves />
          <div className="container hero__inner">
            <div className="hero__status hero-in" style={{ ["--d" as string]: "0ms" }}>
              <OpenStatus />
            </div>
            <h1 id="hero-title" className="hero__title">
              <span className="sr-only">{site.fullName}</span>
              <span className="logo-mask hero__logo hero-in" style={{ ["--d" as string]: "120ms" }} aria-hidden />
            </h1>
            <p className="hero__tagline hero-in" style={{ ["--d" as string]: "260ms" }}>
              {site.tagline}
            </p>
            <div className="hero__ctas hero-in" style={{ ["--d" as string]: "400ms" }}>
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener">
                <WhatsAppIcon size={18} /> Chat on WhatsApp
              </a>
              <a className="btn btn--ghost" href="#visit">
                Visit the shop <ArrowIcon />
              </a>
            </div>
          </div>
          <a href="#about" className="hero__scroll" aria-label="Scroll to about">
            <span />
          </a>
        </section>

        {/* ---------- ABOUT ---------- */}
        <section id="about" className="section about" aria-labelledby="about-title">
          <div className="container about__grid">
            <p className="eyebrow" data-reveal>
              Welcome to La Mer
            </p>
            <h2 id="about-title" className="h2" data-reveal>
              A ladies&rsquo; boutique made for <em>every</em> day, and every occasion.
            </h2>
            <div className="about__body">
              <p data-reveal>
                From everyday comfort to festive elegance, La Mer brings together carefully chosen ladies&rsquo; wear under
                one roof: three-piece sets, tops, pants, party wear and more.
              </p>
              <p data-reveal>
                Step in, take your time, and leave with something you&rsquo;ll love. That&rsquo;s our promise at
                Women&rsquo;s Villa.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- COLLECTION ---------- */}
        <section id="collection" className="section section--mist" aria-labelledby="collection-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow" data-reveal>
                What we carry
              </p>
              <h2 id="collection-title" className="h2" data-reveal>
                Thoughtfully chosen, all in one place
              </h2>
            </div>
            <ul className="cats">
              {site.categories.map((c, i) => (
                <li key={c.name} className="cat" data-reveal style={{ ["--d" as string]: `${i * 70}ms` }}>
                  <span className="cat__num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="cat__name">{c.name}</span>
                  <span className="cat__note">{c.note}</span>
                </li>
              ))}
            </ul>
            <p className="soon" data-reveal>
              <span className="soon__line" /> New collections gallery coming soon — Maxi, Three-piece &amp; Partywear
            </p>
          </div>
        </section>

        {/* ---------- CONNECT ---------- */}
        <section id="connect" className="section" aria-labelledby="connect-title">
          <div className="container">
            <div className="section__head">
              <p className="eyebrow" data-reveal>
                Stay connected
              </p>
              <h2 id="connect-title" className="h2" data-reveal>
                Find us wherever you are
              </h2>
            </div>
            <div className="cards">
              {cards.map((c, i) => {
                const live = Boolean(c.href);
                const inner = (
                  <>
                    <span className="card__icon">{c.icon}</span>
                    <span className="card__title">{c.title}</span>
                    <span className="card__text">{c.text}</span>
                    <span className="card__cta">
                      {live ? (
                        <>
                          {c.cta} <ArrowIcon size={16} />
                        </>
                      ) : (
                        "Coming soon"
                      )}
                    </span>
                  </>
                );
                return live ? (
                  <a
                    key={c.key}
                    href={c.href}
                    target="_blank"
                    rel="noopener"
                    className={`card card--${c.key}`}
                    data-reveal
                    style={{ ["--d" as string]: `${i * 80}ms` }}
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={c.key}
                    className={`card card--soon card--${c.key}`}
                    data-reveal
                    style={{ ["--d" as string]: `${i * 80}ms` }}
                  >
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- VISIT ---------- */}
        <section id="visit" className="section section--mist" aria-labelledby="visit-title">
          <div className="container visit">
            <div className="visit__info">
              <p className="eyebrow" data-reveal>
                Visit us
              </p>
              <h2 id="visit-title" className="h2" data-reveal>
                Come say hello
              </h2>

              <ul className="info">
                <li data-reveal>
                  <PinIcon />
                  <div>
                    <strong>Address</strong>
                    <span>{fullAddress}</span>
                  </div>
                </li>
                <li data-reveal>
                  <ClockIcon />
                  <div>
                    <strong>Opening hours</strong>
                    <span>
                      {site.hours.days}, {site.hours.label}
                    </span>
                    <OpenStatus compact />
                  </div>
                </li>
                <li data-reveal>
                  <PhoneIcon />
                  <div>
                    <strong>Call us</strong>
                    {site.phones.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`}>
                        {p.display}
                        {p.whatsapp && <em className="tag">WhatsApp</em>}
                      </a>
                    ))}
                  </div>
                </li>
              </ul>

              <div className="visit__ctas" data-reveal>
                <a className="btn" href={site.directionsUrl} target="_blank" rel="noopener">
                  <PinIcon size={18} /> Get directions
                </a>
                <a className="btn btn--ghost" href={`tel:${site.phones[0].tel}`}>
                  <PhoneIcon size={18} /> Call now
                </a>
              </div>
            </div>
            <div className="visit__map" data-reveal>
              <MapEmbed />
            </div>
          </div>
        </section>
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <span className="logo-mask footer__logo" aria-label={site.fullName} role="img" />
            <p className="footer__tag">{site.tagline}</p>
          </div>
          <div className="footer__col">
            <strong>Contact</strong>
            {site.phones.map((p) => (
              <a key={p.tel} href={`tel:${p.tel}`}>
                {p.display}
              </a>
            ))}
            <a href={site.social.instagram} target="_blank" rel="noopener">
              {site.social.instagramHandle}
            </a>
          </div>
          <div className="footer__col">
            <strong>Visit</strong>
            <span>{site.address.street}</span>
            <span>
              {site.address.locality}, {site.address.district} {site.address.postalCode}
            </span>
            <span>
              {site.hours.days}, {site.hours.label}
            </span>
          </div>
        </div>
        <div className="container footer__bottom">
          <span>© {new Date().getFullYear()} La Mer — Women&rsquo;s Villa</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <a
        className="fab"
        href={whatsappLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with La Mer on WhatsApp"
      >
        <WhatsAppIcon size={28} />
      </a>
    </>
  );
}
