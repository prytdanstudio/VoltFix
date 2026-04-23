
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock3,
  Globe,
  Lightbulb,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from "lucide-react";

const translations = {
  en: {
    lang: "EN",
    switchLabel: "PL",
    nav: [
      ["services", "Services"],
      ["why", "Why us"],
      ["area", "Service area"],
      ["testimonials", "Testimonials"],
      ["contact", "Contact"],
    ],
    callNow: "Call now",
    freeQuote: "Get a free quote",
    hero: {
      kicker: "Premium electrician support for homes, offices, and urgent callouts",
      title: "Reliable electrician services for homes and businesses",
      body:
        "Fast response, clean work, and dependable electrical solutions for repairs, installations, upgrades, and emergencies across Warsaw.",
      trust: "Licensed professionals  |  Fast response  |  Local service",
      stats: [
        ["15+", "Years of practical experience"],
        ["4.9/5", "Average rating from local clients"],
        ["Same day", "Emergency and urgent support"],
      ],
      badges: ["Residential specialists", "Commercial support", "Transparent pricing"],
      cardTitle: "Modern electrical work with a polished customer experience",
      cardBody:
        "VoltFix combines careful workmanship, premium communication, and fast local response so every visit feels reassuring from the first call.",
    },
    services: {
      kicker: "Services",
      title: "Professional electrical work designed for modern properties",
      body:
        "From quick repairs to larger upgrades, every job is planned cleanly, priced clearly, and completed with safety front of mind.",
      items: [
        ["Electrical repairs", "Diagnosis and repairs for faults, tripping circuits, power loss, and damaged wiring."],
        ["Lighting installation", "Elegant indoor, outdoor, and architectural lighting fitted with precision."],
        ["Socket and switch replacement", "Upgrades for worn fittings, smart layouts, and better day-to-day usability."],
        ["Fuse box upgrades", "Consumer unit replacements and system modernisation for safer electrical performance."],
        ["Emergency electrician", "Rapid support for urgent electrical issues that need same-day attention."],
        ["Commercial electrical work", "Dependable service for offices, shops, rental units, and managed properties."],
      ],
    },
    why: {
      kicker: "Why VoltFix",
      title: "A high-end local service business experience",
      body:
        "We built this service around what clients actually value: speed, clarity, respect for the property, and work that feels dependable long after the visit.",
      items: [
        ["Fast response times", "Clear arrival windows, efficient scheduling, and urgent support when timing matters."],
        ["Transparent pricing", "Straightforward estimates and practical recommendations without pressure."],
        ["Clean and safe work", "Tidy finishes, safety-first execution, and attention to every last detail."],
        ["Trusted local electrician", "Friendly communication and a reputation built through reliable service."],
      ],
    },
    emergency: {
      kicker: "Urgent help",
      title: "Need an electrician urgently?",
      body: "Same-day help available for urgent electrical issues in Warsaw and nearby areas.",
      cta: "Call for emergency service",
    },
    area: {
      kicker: "Coverage",
      title: "Serving Warsaw and nearby areas",
      body:
        "Fast response across central Warsaw, Mokotow, Wola, Ursynow, Praga, and surrounding neighbourhoods for homes, offices, and managed properties.",
      points: ["Local response team", "Flexible booking windows", "Residential and commercial visits"],
      primary: "Primary service area",
      primaryBody: "Fast appointments for apartments, houses, offices, retail units, and managed properties.",
    },
    testimonials: {
      kicker: "Testimonials",
      title: "Recommended by homeowners and business clients",
      items: [
        [
          "Brilliant service from first phone call to finish. The fault was fixed quickly, everything was explained clearly, and the apartment was left spotless.",
          "Anna K.",
          "Homeowner, Mokotow",
        ],
        [
          "We needed lighting and sockets updated in our office with minimal disruption. VoltFix worked around our hours and the finish looked excellent.",
          "Piotr M.",
          "Office manager, Wola",
        ],
        [
          "After losing power late in the day, they arrived fast and made everything safe the same evening. Calm, professional, and very reassuring.",
          "Katarzyna R.",
          "Property owner, Ursynow",
        ],
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Book a visit or request a free quote",
      body:
        "Tell us what you need and we will get back to you promptly with the next available slot or a clear estimate.",
      form: {
        name: "Full name",
        phone: "Phone number",
        email: "Email address",
        message: "How can we help?",
        placeholders: {
          name: "Your name",
          phone: "Best number to reach you",
          email: "you@example.com",
          message: "Describe the work you need, your area, and preferred timing.",
        },
        submit: "Request my quote",
        sent: "Quote request sent",
      },
      details: ["Phone", "Email", "Hours"],
      hours: "Mon-Fri 7:00-19:00, Sat 8:00-14:00",
      helper: "We reply quickly to quote requests and urgent enquiries.",
    },
    map: {
      kicker: "Service location",
      title: "Where we operate",
      body: "We provide services across Warsaw and nearby districts.",
      addressLabel: "Our service base",
      address: "ul. Marszalkowska 10, Warszawa",
    },
    footer: {
      text: "Premium electrical services for homes, businesses, and urgent callouts across Warsaw.",
      quick: "Quick links",
      contact: "Contact",
    },
    promoBadge: "Fast appointment availability",
    brandTagline: "Premium electrician service",
  },
  pl: {
    lang: "PL",
    switchLabel: "EN",
    nav: [
      ["services", "Uslugi"],
      ["why", "Dlaczego my"],
      ["area", "Obszar dzialania"],
      ["testimonials", "Opinie"],
      ["contact", "Kontakt"],
    ],
    callNow: "Zadzwon teraz",
    freeQuote: "Darmowa wycena",
    hero: {
      kicker: "Profesjonalny elektryk dla domow, biur i pilnych zgloszen",
      title: "Niezawodne uslugi elektryczne dla domow i firm",
      body:
        "Szybka reakcja, czysta praca i sprawdzone rozwiazania elektryczne dla napraw, instalacji, modernizacji i awarii na terenie Warszawy.",
      trust: "Uprawnieni fachowcy  |  Szybki dojazd  |  Lokalna obsluga",
      stats: [
        ["15+", "Lat praktycznego doswiadczenia"],
        ["4.9/5", "Srednia ocena od lokalnych klientow"],
        ["Tego samego dnia", "Pomoc awaryjna i pilne zlecenia"],
      ],
      badges: ["Specjalisci od domow", "Wsparcie dla firm", "Przejrzyste ceny"],
      cardTitle: "Nowoczesne prace elektryczne z dopracowana obsluga klienta",
      cardBody:
        "VoltFix laczy staranne wykonanie, wysoki standard komunikacji i szybka lokalna reakcje, dzieki czemu cala usluga daje poczucie spokoju od pierwszego kontaktu.",
    },
    services: {
      kicker: "Uslugi",
      title: "Profesjonalne prace elektryczne dla nowoczesnych nieruchomosci",
      body:
        "Od szybkich napraw po wieksze modernizacje - kazde zlecenie jest dobrze zaplanowane, jasno wycenione i wykonane z naciskiem na bezpieczenstwo.",
      items: [
        ["Naprawy elektryczne", "Diagnostyka i usuwanie usterek, przepiec, zaniku zasilania oraz uszkodzonego okablowania."],
        ["Montaz oswietlenia", "Estetyczne oswietlenie wewnetrzne, zewnetrzne i dekoracyjne montowane z duza dokladnoscia."],
        ["Wymiana gniazdek i wlacznikow", "Wymiana zuzytych elementow, lepszy uklad i wygodniejsze codzienne uzytkowanie."],
        ["Modernizacja rozdzielni", "Wymiana skrzynek i unowoczesnienie instalacji dla wyzszego poziomu bezpieczenstwa."],
        ["Elektryk awaryjny", "Szybka pomoc przy pilnych problemach elektrycznych wymagajacych reakcji tego samego dnia."],
        ["Instalacje dla firm", "Rzetelna obsluga biur, lokali handlowych, wynajmowanych nieruchomosci i wspolnot."],
      ],
    },
    why: {
      kicker: "Dlaczego VoltFix",
      title: "Lokalna usluga premium zaprojektowana wokol wygody klienta",
      body:
        "Ten serwis powstal wokol rzeczy, ktore klienci naprawde cenia: szybkosc, jasne zasady, szacunek do nieruchomosci i prace, ktore daja spokoj na dlugo.",
      items: [
        ["Szybki czas reakcji", "Jasne wideki przyjazdu, sprawna organizacja i pilna pomoc wtedy, gdy czas ma znaczenie."],
        ["Przejrzyste ceny", "Czytelne wyceny i praktyczne rekomendacje bez niepotrzebnej presji."],
        ["Czysta i bezpieczna praca", "Dopieszczone wykonanie, bezpieczenstwo na pierwszym miejscu i dbalosc o szczegoly."],
        ["Zaufany lokalny elektryk", "Przyjazna komunikacja i reputacja budowana przez rzetelna obsluge."],
      ],
    },
    emergency: {
      kicker: "Pilna pomoc",
      title: "Potrzebujesz elektryka na juz?",
      body: "Pomoc tego samego dnia przy pilnych problemach elektrycznych w Warszawie i okolicy.",
      cta: "Zadzwon po pilna pomoc",
    },
    area: {
      kicker: "Obszar dzialania",
      title: "Obslugujemy Warszawe i pobliskie okolice",
      body:
        "Szybki dojazd do centrum Warszawy, Mokotowa, Woli, Ursynowa, Pragi i okolic dla domow, biur oraz zarzadzanych nieruchomosci.",
      points: ["Lokalny zespol", "Elastyczne terminy", "Obsluga domow i firm"],
      primary: "Glowny obszar obslugi",
      primaryBody: "Szybkie wizyty dla mieszkan, domow, biur, lokali handlowych i nieruchomosci inwestycyjnych.",
    },
    testimonials: {
      kicker: "Opinie",
      title: "Polecany przez wlascicieli mieszkan i klientow biznesowych",
      items: [
        [
          "Swietna obsluga od pierwszego telefonu do zakonczenia pracy. Usterka zostala szybko usunieta, wszystko bylo jasno wyjasnione, a mieszkanie zostalo perfekcyjnie posprzatane.",
          "Anna K.",
          "Wlascicielka mieszkania, Mokotow",
        ],
        [
          "Potrzebowalismy modernizacji oswietlenia i gniazdek w biurze bez zaklocania pracy zespolu. VoltFix dopasowal sie do godzin i wykonal wszystko bardzo estetycznie.",
          "Piotr M.",
          "Office manager, Wola",
        ],
        [
          "Po utracie zasilania pod wieczor przyjechali bardzo szybko i jeszcze tego samego dnia przywrocili bezpieczenstwo. Spokojni, profesjonalni i godni zaufania.",
          "Katarzyna R.",
          "Wlascicielka nieruchomosci, Ursynow",
        ],
      ],
    },
    contact: {
      kicker: "Kontakt",
      title: "Umow wizyte lub popros o darmowa wycene",
      body:
        "Opisz, czego potrzebujesz, a szybko wrocimy z najblizszym terminem lub przejrzysta wycena.",
      form: {
        name: "Imie i nazwisko",
        phone: "Numer telefonu",
        email: "Adres e-mail",
        message: "W czym mozemy pomoc?",
        placeholders: {
          name: "Twoje imie i nazwisko",
          phone: "Najlepszy numer kontaktowy",
          email: "ty@przyklad.pl",
          message: "Opisz potrzebna usluge, lokalizacje i dogodny termin.",
        },
        submit: "Popros o wycene",
        sent: "Wyslano prosbe o wycene",
      },
      details: ["Telefon", "E-mail", "Godziny pracy"],
      hours: "Pon-Pt 7:00-19:00, Sob 8:00-14:00",
      helper: "Szybko odpowiadamy na zapytania o wycene i pilne zgloszenia.",
    },
    map: {
      kicker: "Lokalizacja uslug",
      title: "Gdzie dzialamy",
      body: "Obslugujemy Warszawe i pobliskie dzielnice.",
      addressLabel: "Nasza baza uslugowa",
      address: "ul. Marszalkowska 10, Warszawa",
    },
    footer: {
      text: "Uslugi elektryczne premium dla domow, firm i pilnych zgloszen na terenie Warszawy.",
      quick: "Szybkie linki",
      contact: "Kontakt",
    },
    promoBadge: "Dostepne szybkie terminy",
    brandTagline: "Profesjonalne uslugi elektryczne",
  },
};

const serviceIcons = [Zap, Lightbulb, Wrench, ShieldCheck, Clock3, Building2];
const whyIcons = [Clock3, BadgeCheck, Sparkles, ShieldCheck];
const areaIcons = [Globe, Clock3, Building2];
const mapEmbedUrl =
  "https://www.google.com/maps?q=ul.%20Marszalkowska%2010,%20Warszawa&z=14&output=embed";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
  }),
};

const SectionHeading = ({ kicker, title, body, align = "center" }) => (
  <motion.div
    className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
    variants={fadeUp}
  >
    <p className="section-kicker">{kicker}</p>
    <h2 className="section-title mt-4">{title}</h2>
    {body ? <p className="section-copy mt-5">{body}</p> : null}
  </motion.div>
);

function App() {
  const [language, setLanguage] = useState("pl");
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const navItems = useMemo(() => t.nav, [t]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === "pl" ? "en" : "pl"));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    event.target.reset();
    window.setTimeout(() => setSubmitted(false), 2400);
  };

  return (
    <div className="relative overflow-hidden pb-24 md:pb-0">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-hero-grid bg-[size:42px_42px] opacity-[0.06]" />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
        <div className="section-shell">
          <div className="flex min-h-[84px] items-center justify-between gap-4">
            <a href="#top" className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-300 to-brand-700 text-sm font-extrabold text-white shadow-glow">
                VF
              </div>
              <div>
                <p className="font-display text-lg font-bold leading-none">VoltFix</p>
                <p className="mt-1 text-xs uppercase tracking-[0.28em] text-mist/80">{t.brandTagline}</p>
              </div>
            </a>

            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map(([id, label]) => (
                <a key={id} href={`#${id}`} className="text-sm font-semibold text-mist transition hover:text-white">
                  {label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={toggleLanguage}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-white transition hover:border-brand-300/40 hover:bg-white/10"
              >
                <Globe size={16} />
                {t.lang} / {t.switchLabel}
              </button>
              <a className="primary-button" href="tel:+48573583700">
                <Phone className="mr-2 h-4 w-4" />
                {t.callNow}
              </a>
            </div>

            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 lg:hidden"
              onClick={() => setMenuOpen((current) => !current)}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                className="glass-panel mb-4 flex flex-col gap-4 p-4 lg:hidden"
              >
                {navItems.map(([id, label]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className="text-sm font-semibold text-mist"
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </a>
                ))}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={toggleLanguage}
                    className="secondary-button !px-4 !py-2"
                  >
                    <Globe className="mr-2 h-4 w-4" />
                    {t.lang} / {t.switchLabel}
                  </button>
                  <a className="primary-button !px-4 !py-2" href="tel:+48573583700">
                    {t.callNow}
                  </a>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <main id="top">
        <section className="relative py-16 sm:py-20 lg:py-24">
          <div className="section-shell">
            <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
              <motion.div initial="hidden" animate="visible" variants={fadeUp} className="relative">
                <p className="section-kicker">{t.hero.kicker}</p>
                <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.95] text-white sm:text-6xl lg:text-7xl">
                  {t.hero.title}
                </h1>
                <p className="section-copy mt-6 max-w-2xl">{t.hero.body}</p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a className="primary-button" href="tel:+48573583700">
                    <Phone className="mr-2 h-4 w-4" />
                    {t.callNow}
                  </a>
                  <a className="secondary-button" href="#contact">
                    {t.freeQuote}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </div>

                <p className="mt-6 text-sm font-semibold text-slate-200">{t.hero.trust}</p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {t.hero.badges.map((badge) => (
                    <div
                      key={badge}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100"
                    >
                      {badge}
                    </div>
                  ))}
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                  {t.hero.stats.map(([value, label], index) => (
                    <motion.div
                      key={label}
                      custom={index * 0.08}
                      initial="hidden"
                      animate="visible"
                      variants={fadeUp}
                      className="glass-panel rounded-[24px] p-5"
                    >
                      <div className="font-display text-3xl font-bold text-white">{value}</div>
                      <div className="mt-2 text-sm leading-6 text-mist">{label}</div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={fadeUp}
                custom={0.12}
                className="relative"
              >
                <div className="absolute -left-6 top-10 hidden h-24 w-24 rounded-full bg-brand-400/20 blur-3xl lg:block" />
                <div className="glass-panel overflow-hidden rounded-[32px]">
                  <div className="relative h-[280px] sm:h-[360px] lg:h-[520px]">
                    <img
                    
                      src="https://images.unsplash.com/photo-1676630656246-3047520adfdf?q=80&w=1716&auto=format&fit=crop&w=1200&q=80&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                      alt="Electrician working on residential installation"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-transparent" />
                  </div>
                  <div className="grid gap-5 p-6 sm:p-8">
                    <div className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-300/20 bg-brand-400/10 px-4 py-2 text-sm font-bold text-brand-300">
                      <Zap className="h-4 w-4" />
                      {t.promoBadge}
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-white">{t.hero.cardTitle}</h2>
                      <p className="mt-3 text-base leading-7 text-mist">{t.hero.cardBody}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="services" className="py-16 sm:py-20">
          <div className="section-shell">
            <SectionHeading kicker={t.services.kicker} title={t.services.title} body={t.services.body} />
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {t.services.items.map(([title, body], index) => {
                const Icon = serviceIcons[index];
                return (
                  <motion.article
                    key={title}
                    initial="hidden"
                    whileInView="visible"
                    whileHover={{ y: -6 }}
                    viewport={{ once: true, amount: 0.2 }}
                    variants={fadeUp}
                    custom={index * 0.06}
                    className="glass-panel group rounded-[28px] p-6"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400/20 to-brand-700/20 text-brand-300 transition group-hover:from-brand-400/30 group-hover:to-brand-700/30">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-white">{title}</h3>
                    <p className="mt-3 text-base leading-7 text-mist">{body}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="why" className="py-16 sm:py-20">
          <div className="section-shell">
            <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <div>
                <SectionHeading kicker={t.why.kicker} title={t.why.title} body={t.why.body} align="left" />
                <div className="mt-8 overflow-hidden rounded-[32px] border border-white/10 shadow-panel">
                  <img
                    src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80"
                    alt="Modern residential electrical installation"
                    className="h-[280px] w-full object-cover sm:h-[360px]"
                  />
                </div>
              </div>
              <div className="grid gap-5 md:grid-cols-2">
                {t.why.items.map(([title, body], index) => {
                  const Icon = whyIcons[index];
                  return (
                    <motion.article
                      key={title}
                      initial="hidden"
                      whileInView="visible"
                      whileHover={{ y: -6 }}
                      viewport={{ once: true, amount: 0.2 }}
                      variants={fadeUp}
                      custom={index * 0.08}
                      className="glass-panel rounded-[28px] p-6"
                    >
                      <Icon className="h-7 w-7 text-brand-300" />
                      <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
                      <p className="mt-3 text-base leading-7 text-mist">{body}</p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="section-shell">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeUp}
              className="glass-panel grid gap-8 overflow-hidden rounded-[36px] border-brand-300/10 bg-gradient-to-r from-brand-500/10 via-white/5 to-transparent p-8 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
            >
              <div>
                <p className="section-kicker">{t.emergency.kicker}</p>
                <h2 className="section-title mt-4">{t.emergency.title}</h2>
                <p className="section-copy mt-5 max-w-2xl">{t.emergency.body}</p>
                <a className="primary-button mt-7" href="tel:+48573583700">
                  <Phone className="mr-2 h-4 w-4" />
                  {t.emergency.cta}
                </a>
              </div>
              <div className="overflow-hidden rounded-[28px] border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80"
                  alt="Electrician carrying out urgent service in a clean interior"
                  className="h-[240px] w-full object-cover sm:h-[320px]"
                />
              </div>
            </motion.div>
          </div>
        </section>

        <section id="area" className="py-16 sm:py-20">
          <div className="section-shell">
            <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <SectionHeading kicker={t.area.kicker} title={t.area.title} body={t.area.body} align="left" />
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                className="glass-panel rounded-[32px] p-8"
              >
                <div className="grid gap-4 sm:grid-cols-3">
                  {t.area.points.map((point, index) => {
                    const Icon = areaIcons[index];
                    return (
                      <div key={point} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                        <Icon className="h-6 w-6 text-brand-300" />
                        <p className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-slate-200">{point}</p>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6 rounded-[24px] border border-brand-300/10 bg-gradient-to-r from-brand-400/10 to-transparent p-6">
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-300">{t.area.primary}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-white">Warsaw</h3>
                  <p className="mt-3 text-base leading-7 text-mist">{t.area.primaryBody}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-16 sm:py-20">
          <div className="section-shell">
            <SectionHeading kicker={t.testimonials.kicker} title={t.testimonials.title} />
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {t.testimonials.items.map(([quote, name, role], index) => (
                <motion.article
                  key={name}
                  initial="hidden"
                  whileInView="visible"
                  whileHover={{ y: -6 }}
                  viewport={{ once: true, amount: 0.2 }}
                  variants={fadeUp}
                  custom={index * 0.06}
                  className="glass-panel rounded-[28px] p-6"
                >
                  <div className="flex items-center gap-1 text-brand-300">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Sparkles key={starIndex} className="h-4 w-4" />
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-7 text-slate-100">{quote}</p>
                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="font-display text-xl font-semibold text-white">{name}</p>
                    <p className="mt-1 text-sm text-mist">{role}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="section-shell">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <SectionHeading kicker={t.map.kicker} title={t.map.title} body={t.map.body} align="left" />
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="glass-panel overflow-hidden rounded-[32px]"
              >
                <div className="aspect-[16/10] w-full">
                  <iframe
                    title="VoltFix service area map"
                    src={mapEmbedUrl}
                    className="h-full w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="border-t border-white/10 p-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-400/20 to-brand-700/20 text-brand-300">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold uppercase tracking-[0.22em] text-brand-300">
                        {t.map.addressLabel}
                      </p>
                      <p className="mt-2 text-base font-semibold text-white">{t.map.address}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 sm:py-20">
          <div className="section-shell">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <SectionHeading kicker={t.contact.kicker} title={t.contact.title} body={t.contact.body} align="left" />
                <div className="mt-8 space-y-4">
                  {[
                    [t.contact.details[0], "+48 573 583 700", "tel:+48573583700"],
                    [t.contact.details[1], "voltfix@gmail.com", "mailto:voltfix@gmail.com"],
                    [t.contact.details[2], t.contact.hours, null],
                  ].map(([label, value, href]) => (
                    <div key={label} className="glass-panel rounded-[24px] p-5">
                      <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-300">{label}</p>
                      {href ? (
                        <a href={href} className="mt-3 block text-lg font-semibold text-white">
                          {value}
                        </a>
                      ) : (
                        <p className="mt-3 text-lg font-semibold text-white">{value}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <motion.form
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.25 }}
                variants={fadeUp}
                onSubmit={handleSubmit}
                className="glass-panel rounded-[32px] p-6 sm:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="text-sm font-semibold text-slate-100">
                    {t.contact.form.name}
                    <input
                      required
                      type="text"
                      placeholder={t.contact.form.placeholders.name}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-mist/70 focus:border-brand-300/40 focus:outline-none"
                    />
                  </label>
                  <label className="text-sm font-semibold text-slate-100">
                    {t.contact.form.phone}
                    <input
                      required
                      type="tel"
                      placeholder={t.contact.form.placeholders.phone}
                      className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-mist/70 focus:border-brand-300/40 focus:outline-none"
                    />
                  </label>
                </div>
                <label className="mt-5 block text-sm font-semibold text-slate-100">
                  {t.contact.form.email}
                  <input
                    required
                    type="email"
                    placeholder={t.contact.form.placeholders.email}
                    className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-mist/70 focus:border-brand-300/40 focus:outline-none"
                  />
                </label>
                <label className="mt-5 block text-sm font-semibold text-slate-100">
                  {t.contact.form.message}
                  <textarea
                    required
                    rows="6"
                    placeholder={t.contact.form.placeholders.message}
                    className="mt-2 w-full rounded-[24px] border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-mist/70 focus:border-brand-300/40 focus:outline-none"
                  />
                </label>
                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button type="submit" className="primary-button">
                    {submitted ? t.contact.form.sent : t.contact.form.submit}
                  </button>
                  <p className="text-sm text-mist">{t.contact.helper}</p>
                </div>
              </motion.form>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10">
        <div className="section-shell">
          <div className="grid gap-8 lg:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-300 to-brand-700 text-sm font-extrabold text-white">
                  VF
                </div>
                <div>
                  <p className="font-display text-lg font-bold">VoltFix</p>
                  <p className="text-sm text-mist">{t.footer.text}</p>
                </div>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-300">{t.footer.quick}</p>
              <div className="mt-4 flex flex-col gap-3">
                {navItems.map(([id, label]) => (
                  <a key={id} href={`#${id}`} className="text-sm font-semibold text-mist transition hover:text-white">
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-brand-300">{t.footer.contact}</p>
              <div className="mt-4 flex flex-col gap-3 text-sm font-semibold text-mist">
                <a href="tel:+48573583700" className="transition hover:text-white">+48 573 583 700</a>
                <a href="mailto:voltfix@gmail.com" className="transition hover:text-white">
                  voltfix@gmail.com
                </a>
                <p>Warsaw, Poland</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 md:hidden">
        <a
          href="tel:+48573583700"
          className="primary-button w-full max-w-xs shadow-[0_18px_50px_rgba(15,124,242,0.35)]"
        >
          <Phone className="mr-2 h-4 w-4" />
          {t.callNow}
        </a>
      </div>
    </div>
  );
}

export default App;
