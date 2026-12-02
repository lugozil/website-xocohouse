// Landing — Weddings 2027 (paid-traffic page). No nav, minimal footer.
// One codebase for both languages: the shell sets window.XH_LANG ('en' | 'es')
// and window.XH_BASE (absolute path to the site root, "/", so /wedding and /wedding/ both resolve).
const XH_BASE = window.XH_BASE || '/';
const XH_LANG = window.XH_LANG === 'es' ? 'es' : 'en';
const PHONE_NUMBER = '+13128746699'; // same line for texts and calls
// Dedicated landing form (duplicate of the website form) so its styling can be tuned in GHL
// without touching the form used on the main site's contact page.
const GHL_FORM_ID = '0MlSGM1aockokBUZLPrM';

const COPY = {
  en: {
    kicker: 'Weddings 2027 · Pilsen, Chicago',
    h1: 'Celebrate Your Dream 2027 Wedding at Pilsen’s Premier Art Gallery.',
    sub: 'Combine modern sophistication, natural light, and a flexible space for up to 250 seated guests. FREE BYOB (Bring Your Own Beverage) with zero per-person drink markups.',
    formTitle: 'Check 2027 Availability',
    formNote: 'Tell us your estimated date and guest count. A coordinator will reply with availability and our Pilsen wedding guide.',
    heroAlt: 'A wedding ceremony at Xoco House Gallery, the couple at the altar framed by their wedding party',
    benefits: [
      { icon: 'bottle', title: 'BYOB Freedom (Save Thousands)', text: 'No mandatory drink packages. Bring your own alcohol and beverage catering with zero penalties.' },
      { icon: 'gallery', title: 'Gallery Design & Natural Light', text: 'High ceilings and skylights, perfect for photography and video on 18th Street in Pilsen.' },
      { icon: 'glass', title: 'Essential Infrastructure Included', text: 'Luxury tables, designer chairs, stage, and certified bartenders included in the rate.' },
    ],
    urgKicker: '2027 Planning',
    urgTitle: 'Why are Pilsen couples securing their 2027 dates right now?',
    urgItems: [
      { title: 'Freeze Current Rates', text: 'Protect yourself against annual price adjustments and secure pre-sale pricing.' },
      { title: 'Priority Weekend Access', text: 'Select the best Spring and Autumn 2027 dates before anyone else.' },
    ],
    bonusLabel: 'Fast-Action Bonus',
    bonusText: 'Book a tour this month and receive a complimentary Ambient Uplighting Package for your reception.',
    urgCta: 'Check 2027 Availability',
    urgAlt: 'The gallery hall filled with natural light from the skylights',
    testKicker: 'Real Couples',
    quote: 'We were looking for a venue in Pilsen that felt artistic yet gave us control over our budget. Xoco House delivered, and we saved significantly.',
    sig: 'Sofia & Marcus',
    sigPlace: 'Chicago, IL',
    testAlt: 'A couple sharing their first dance at Xoco House Gallery',
    finalTitle: 'Your 2027 wedding deserves a unique stage in Pilsen. Let’s talk.',
    btnForm: 'Complete Quote Form',
    btnSms: 'Text Us ·',
    tourLink: 'Schedule an In-Person Private Tour',
    smsMsg: 'Hi! I’m interested in Xoco House Gallery for my 2027 wedding. Could you share availability?',
    floatGroup: 'Contact us',
    floatSms: 'Text',
    floatCall: 'Call',
    floatSmsAria: 'Text us at 312-874-6699',
    floatCallAria: 'Call us at 312-874-6699',
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    rights: '© 2026 Xoco House Gallery',
  },
  es: {
    kicker: 'Bodas 2027 · Pilsen, Chicago',
    h1: 'Asegura el Salón de Bodas de tus Sueños en Pilsen para el 2027.',
    sub: 'Combina la elegancia de una galería de arte contemporáneo, luz natural y un espacio flexible para hasta 250 invitados. Sin tarifas ocultas y con total libertad de bebidas (BYOB).',
    formTitle: 'Verifica tu disponibilidad 2027',
    formNote: 'Cuéntanos tu fecha estimada y número de invitados. Un coordinador te responderá con la disponibilidad.',
    heroAlt: 'Una ceremonia de boda en Xoco House Gallery, la pareja en el altar junto a su cortejo',
    benefits: [
      { icon: 'bottle', title: 'BYOB Free (Ahorro Real)', text: 'Trae tus propias bebidas y licores sin cargos obligatorios por persona ni comisiones ocultas.' },
      { icon: 'gallery', title: 'Diseño de Galería & Luz Natural', text: 'Arquitectura industrial refinada en la Calle 18 de Pilsen, perfecta para fotografía y videos memorables.' },
      { icon: 'glass', title: 'Todo Incluido Esencial', text: 'Mobiliario de alta gama (mesas y sillas), escenario para música y bartenders certificados incluidos en la renta.' },
    ],
    urgKicker: 'Planificación 2027',
    urgTitle: '¿Por qué las parejas están apartando su fecha 2027 este mes?',
    urgItems: [
      { title: 'Protege la tarifa actual', text: 'Asegura el precio de hoy antes de los ajustes anuales.' },
      { title: 'Acceso prioritario', text: 'Elige entre los mejores fines de semana de primavera y otoño de 2027 en Chicago.' },
    ],
    bonusLabel: 'Bono de acción rápida',
    bonusText: 'Reserva una visita este mes y recibe un paquete de iluminación ambiental de cortesía para tu banquete.',
    urgCta: 'Verificar disponibilidad 2027',
    urgAlt: 'El salón de la galería lleno de luz natural de los tragaluces',
    testKicker: 'Parejas reales',
    quote: 'Buscábamos un espacio en Pilsen que fuera amplio, moderno y que no nos atara a paquetes de bebidas carísimos. Xoco House superó lo que imaginábamos para nuestra boda y ahorramos miles de dólares.',
    sig: 'Sofia & Marcus',
    sigPlace: 'Pareja casada en Chicago',
    testAlt: 'Una pareja en su primer baile en Xoco House Gallery',
    finalTitle: 'Tu boda en el 2027 merece un escenario único en Pilsen.',
    btnForm: 'Completar formulario de cotización',
    btnSms: 'Envíanos un texto ·',
    tourLink: 'Agenda una visita privada en persona',
    smsMsg: '¡Hola! Me interesa Xoco House Gallery para mi boda en 2027. ¿Me comparten disponibilidad?',
    floatGroup: 'Contáctanos',
    floatSms: 'Texto',
    floatCall: 'Llamar',
    floatSmsAria: 'Envíanos un mensaje de texto al 312-874-6699',
    floatCallAria: 'Llámanos al 312-874-6699',
    privacy: 'Política de Privacidad',
    terms: 'Términos y Condiciones',
    rights: '© 2026 Xoco House Gallery',
  },
};

const T = COPY[XH_LANG];
// "?&body=" is the one form that pre-fills the message on both iOS and Android.
const SMS_URL = 'sms:' + PHONE_NUMBER + '?&body=' + encodeURIComponent(T.smsMsg);
const TEL_URL = 'tel:' + PHONE_NUMBER;
const img = (p) => XH_BASE + 'assets/' + p;

function trackContact(event, where) {
  try {
    if (window.fbq) window.fbq('track', 'Contact');
    (window.dataLayer = window.dataLayer || []).push({ event, lang: XH_LANG, location: where });
  } catch (e) { /* tracking must never block the click */ }
}
const trackSms = (where) => trackContact('sms_click', where);
const trackCall = (where) => trackContact('call_click', where);

function scrollToForm(e) {
  const el = document.getElementById('form');
  if (!el) return;
  e.preventDefault();
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

// ---------- icons (thin line, terracotta) ----------
function Icon({ name }) {
  const common = { width: 34, height: 34, viewBox: '0 0 32 32', fill: 'none', stroke: 'currentColor',
    strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' };
  if (name === 'bottle') return (
    <svg {...common}><path d="M13.5 3h5M14 3v6.2c0 1-.7 1.6-1.6 2.3C10.8 12.8 10 14.3 10 16.4V27a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V16.4c0-2.1-.8-3.6-2.4-4.9-.9-.7-1.6-1.3-1.6-2.3V3" /><path d="M10 18.5h12M10 24h12" /></svg>
  );
  if (name === 'gallery') return (
    <svg {...common}><path d="M3 28h26M5 28V13M27 28V13M3 13l13-9 13 9H3Z" /><path d="M10.5 28v-8.5a5.5 5.5 0 0 1 11 0V28" /><path d="M16 8.5v.01" /></svg>
  );
  return (
    <svg {...common}><path d="M9 4h14l-1 7a6 6 0 0 1-12 0L9 4Z" /><path d="M9.6 8.5h12.8M16 17v10M11 28h10" /></svg>
  );
}

function SmsIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 11.5a8.4 8.4 0 0 1-12.2 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
      <path d="M8.5 10.5h7M8.5 13.5h4.5" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 16.5v3a1.8 1.8 0 0 1-2 1.8A17.8 17.8 0 0 1 3 5a1.8 1.8 0 0 1 1.8-2h3a1.8 1.8 0 0 1 1.8 1.5c.1 1 .4 1.9.7 2.8a1.8 1.8 0 0 1-.4 1.9L8.6 10.5a14.4 14.4 0 0 0 4.9 4.9l1.3-1.3a1.8 1.8 0 0 1 1.9-.4c.9.3 1.8.6 2.8.7a1.8 1.8 0 0 1 1.5 1.8Z" />
    </svg>
  );
}

// ---------- 1. Hero + instant capture form ----------
function LpHero() {
  React.useEffect(() => {
    if (!document.querySelector('script[src="https://in.dopymes.com/js/form_embed.js"]')) {
      const s = document.createElement('script');
      s.src = 'https://in.dopymes.com/js/form_embed.js';
      document.body.appendChild(s);
    }
  }, []);

  return (
    <section className="lp-hero" data-screen-label="Hero">
      <div className="lp-hero-media">
        <img src={img('photos/wedding-ceremony.webp')} alt={T.heroAlt} fetchpriority="high" />
        <div className="lp-hero-scrim"></div>
      </div>

      <div className="wrap lp-hero-grid">
        <div className="lp-hero-text rise">
          <img className="lp-logo" src={img('logo-horizontal-white.png')} alt="Xoco House Gallery" />
          <div className="kicker on-dark">{T.kicker}</div>
          <h1 className="headline lg on-dark lp-h1">{T.h1}</h1>
          <p className="lede on-dark lp-sub">{T.sub}</p>
        </div>

        <div className="lp-form-card rise" id="form">
          <div className="lp-form-head">
            <div className="lp-form-title">{T.formTitle}</div>
            <p className="lp-form-note">{T.formNote}</p>
          </div>
          <div className="lp-form-frame">
          <iframe
            src={'https://in.dopymes.com/widget/form/' + GHL_FORM_ID}
            style={{ width: '100%', height: '586px', border: 'none', borderRadius: '0px' }}
            id={'inline-' + GHL_FORM_ID}
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Landing page"
            data-height="586"
            data-layout-iframe-id={'inline-' + GHL_FORM_ID}
            data-form-id={GHL_FORM_ID}
            title="Landing page"
          />
          </div>
        </div>
      </div>

      <style>{`
        .lp-hero { position: relative; isolation: isolate; color: var(--xh-bone); overflow: hidden; padding: 56px 0 96px; }
        .lp-hero-media { position: absolute; inset: 0; z-index: -1; background: var(--xh-ink-800); }
        .lp-hero-media img { width: 100%; height: 100%; object-fit: cover; }
        .lp-hero-scrim { position: absolute; inset: 0; pointer-events: none; background:
          linear-gradient(90deg, rgba(16,14,12,0.86) 0%, rgba(16,14,12,0.55) 52%, rgba(16,14,12,0.3) 100%),
          linear-gradient(0deg, rgba(16,14,12,0.55) 0%, rgba(16,14,12,0) 40%); }
        .lp-hero-grid { display: grid; grid-template-columns: 1.1fr minmax(360px, 460px); gap: 64px; align-items: center; min-height: calc(100svh - 152px); }
        .lp-hero-grid > * { min-width: 0; }
        .lp-hero-text { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; }
        .lp-logo { height: 28px; width: auto; margin-bottom: 28px; }
        .lp-h1 { max-width: 15ch; text-shadow: 0 2px 40px rgba(10,9,8,0.3); }
        .lp-sub { max-width: 46ch; }
        .lp-form-card { background: var(--xh-white); color: var(--fg); box-shadow: var(--shadow-lg); overflow: hidden; scroll-margin-top: 24px; }
        .lp-form-head { padding: 30px 32px 4px; border-top: 3px solid var(--accent); }
        .lp-form-title { font-family: var(--font-sans); font-size: 13px; font-weight: 600; letter-spacing: 0.26em; text-transform: uppercase; color: var(--accent); }
        .lp-form-frame { position: relative; min-height: 586px; }
        .lp-form-note { margin: 10px 0 0; font-size: 14px; line-height: 1.6; color: var(--fg-2); }
        @media (max-width: 960px) {
          .lp-hero { padding: 40px 0 56px; }
          .lp-hero-grid { grid-template-columns: 1fr; gap: 36px; min-height: 0; }
          .lp-logo { margin-bottom: 16px; height: 24px; }
          .lp-h1 { max-width: 18ch; }
        }
        @media (max-width: 600px) {
          .lp-h1 { font-size: 2.1rem; }
          .lp-sub { font-size: 1rem; }
          .lp-form-head { padding: 24px 22px 2px; }
        }
      `}</style>
    </section>
  );
}

// ---------- 2. Key benefits ribbon ----------
function LpBenefits() {
  return (
    <section className="lp-ben" data-screen-label="Benefits">
      <div className="wrap lp-ben-grid">
        {T.benefits.map((b, i) => (
          <div className="lp-ben-item reveal" key={b.icon} style={{ '--reveal-delay': (i * 90) + 'ms' }}>
            <span className="lp-ben-icon"><Icon name={b.icon} /></span>
            <h3 className="lp-ben-title">{b.title}</h3>
            <p className="lp-ben-text">{b.text}</p>
          </div>
        ))}
      </div>
      <style>{`
        .lp-ben { background: var(--xh-bone); padding: 88px 0; border-bottom: 1px solid var(--border-soft); }
        .lp-ben-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 56px; }
        .lp-ben-item { display: flex; flex-direction: column; gap: 14px; }
        .lp-ben-icon { color: var(--accent); display: inline-flex; width: 64px; height: 64px; align-items: center; justify-content: center;
          border: 1px solid var(--xh-terracotta-200); border-radius: 999px; background: var(--xh-terracotta-100); }
        .lp-ben-title { margin: 8px 0 0; font-family: var(--font-sans); font-size: 13px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: var(--fg); line-height: 1.5; }
        .lp-ben-text { margin: 0; font-size: 15.5px; line-height: 1.7; color: var(--fg-2); max-width: 34ch; }
        @media (max-width: 860px) { .lp-ben { padding: 64px 0; } .lp-ben-grid { grid-template-columns: 1fr; gap: 40px; } }
      `}</style>
    </section>
  );
}

// ---------- 3. Urgency / 2027 planning ----------
function LpUrgency() {
  return (
    <section className="section lp-urg" data-screen-label="Urgency">
      <div className="wrap lp-urg-grid">
        <figure className="lp-urg-photo reveal-img">
          <img src={img('photos/hall-bright.webp')} alt={T.urgAlt} loading="lazy" />
        </figure>
        <div className="lp-urg-body reveal">
          <div className="kicker">{T.urgKicker}</div>
          <h2 className="headline md lp-urg-title">{T.urgTitle}</h2>
          <ol className="lp-urg-list">
            {T.urgItems.map((it, i) => (
              <li key={i}>
                <span className="lp-urg-num">{String(i + 1).padStart(2, '0')}</span>
                <div><strong>{it.title}</strong><p>{it.text}</p></div>
              </li>
            ))}
          </ol>
          <div className="lp-bonus">
            <span className="lp-urg-num on-clay">03</span>
            <div>
              <strong>{T.bonusLabel}</strong>
              <p>&ldquo;{T.bonusText}&rdquo;</p>
            </div>
          </div>
          <a className="pill pill-solid lp-urg-cta" href="#form" onClick={scrollToForm}>{T.urgCta}</a>
        </div>
      </div>
      <style>{`
        .lp-urg { background: var(--xh-sand-100); }
        .lp-urg-grid { display: grid; grid-template-columns: 1fr 1.05fr; gap: 80px; align-items: center; }
        .lp-urg-grid > * { min-width: 0; }
        .lp-urg-photo { margin: 0; border-radius: var(--r-bento); overflow: hidden; aspect-ratio: 4/5; background: var(--xh-sand-200); }
        .lp-urg-photo img { width: 100%; height: 100%; object-fit: cover; }
        .lp-urg-body { display: flex; flex-direction: column; align-items: flex-start; gap: 22px; }
        .lp-urg-title { max-width: 18ch; }
        .lp-urg-list { list-style: none; margin: 10px 0 0; padding: 0; display: flex; flex-direction: column; gap: 4px; width: 100%; }
        .lp-urg-list li, .lp-bonus { display: grid; grid-template-columns: 44px 1fr; gap: 16px; align-items: start; }
        .lp-urg-list li { padding: 20px 0; border-top: 1px solid var(--xh-stone-300); }
        .lp-urg-num { font-family: var(--font-display); font-size: 22px; line-height: 1.2; color: var(--accent); }
        .lp-urg-num.on-clay { color: var(--xh-bone); }
        .lp-urg-list strong, .lp-bonus strong { display: block; font-size: 13px; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 6px; }
        .lp-urg-list p, .lp-bonus p { margin: 0; font-size: 15.5px; line-height: 1.65; color: var(--fg-2); }
        .lp-bonus { width: 100%; background: var(--accent); color: var(--xh-bone); padding: 24px; border-radius: var(--r-card); }
        .lp-bonus p { color: rgba(249,248,246,0.9); font-family: var(--font-display); font-size: 19px; line-height: 1.4; }
        .lp-urg-cta { margin-top: 10px; }
        @media (max-width: 860px) { .lp-urg-grid { grid-template-columns: 1fr; gap: 44px; } .lp-urg-photo { aspect-ratio: 16/11; } }
        @media (max-width: 480px) { .lp-urg-cta { width: 100%; white-space: normal; text-align: center; } }
      `}</style>
    </section>
  );
}

// ---------- 4. Social proof ----------
function LpTestimonial() {
  return (
    <section className="lp-test" data-screen-label="Testimonial">
      <figure className="lp-test-photo reveal-img">
        <img src={img('photos/wedding-dance.webp')} alt={T.testAlt} loading="lazy" />
      </figure>
      <div className="lp-test-body reveal">
        <div className="kicker on-dark">{T.testKicker}</div>
        <blockquote className="lp-test-q">&ldquo;{T.quote}&rdquo;</blockquote>
        <div className="lp-test-sig">
          <span className="lp-test-name">&mdash; {T.sig}</span>
          <span className="lp-test-place">{T.sigPlace}</span>
        </div>
      </div>
      <style>{`
        .lp-test { display: grid; grid-template-columns: 1fr 1fr; background: var(--xh-ink-900); color: var(--xh-bone); }
        .lp-test > * { min-width: 0; }
        .lp-test-photo { margin: 0; min-height: 560px; }
        .lp-test-photo img { width: 100%; height: 100%; object-fit: cover; }
        .lp-test-body { display: flex; flex-direction: column; justify-content: center; gap: 28px; padding: 96px clamp(28px, 7vw, 110px); }
        .lp-test-q { margin: 0; font-family: var(--font-display); font-style: italic; font-size: clamp(1.5rem, 2.5vw, 2.25rem); line-height: 1.35; color: var(--xh-bone); max-width: 26ch; }
        .lp-test-sig { display: flex; flex-direction: column; gap: 6px; }
        .lp-test-name { font-family: var(--font-display); font-size: 20px; }
        .lp-test-place { font-size: 11px; letter-spacing: 0.26em; text-transform: uppercase; color: rgba(249,248,246,0.55); }
        @media (max-width: 860px) { .lp-test { grid-template-columns: 1fr; } .lp-test-photo { min-height: 0; aspect-ratio: 4/3; } .lp-test-body { padding: 64px 22px 72px; } }
      `}</style>
    </section>
  );
}

// ---------- 5. Final CTA ----------
function LpFinalCta() {
  return (
    <section className="section lp-final" data-screen-label="Final CTA">
      <div className="wrap-narrow lp-final-inner reveal">
        <img className="lp-final-mono" src={img('monogram-simple-terracotta.png')} alt="" aria-hidden="true" />
        <h2 className="headline md lp-final-title">{T.finalTitle}</h2>
        <div className="lp-final-btns">
          <a className="pill pill-solid lp-big" href="#form" onClick={scrollToForm}>{T.btnForm}</a>
          <a className="pill lp-big lp-sms" href={SMS_URL} onClick={() => trackSms('final_cta')}>
            <SmsIcon /><span>{T.btnSms} <span className="lp-nowrap">312-874-6699</span></span>
          </a>
        </div>
        <a className="clink lp-tour" href="#form" onClick={scrollToForm}>{T.tourLink}</a>
      </div>
      <style>{`
        .lp-final { background: var(--xh-bone); }
        .lp-final-inner { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 30px; }
        .lp-final-mono { height: 56px; width: auto; }
        .lp-final-title { max-width: 20ch; }
        .lp-final-btns { display: flex; gap: 16px; flex-wrap: wrap; justify-content: center; margin-top: 6px; }
        .lp-big { padding: 19px 34px; font-size: 14.5px; }
        .lp-nowrap { white-space: nowrap; }
        .lp-sms { background: var(--xh-ink-900); color: var(--xh-bone); }
        .lp-sms:hover { background: var(--xh-ink-700); }
        @media (max-width: 600px) {
          .lp-final-btns { flex-direction: column; width: 100%; }
          .lp-big { width: 100%; white-space: normal; text-align: center; }
        }
      `}</style>
    </section>
  );
}

// ---------- 6. Minimal footer (logo + legal only) ----------
function LpFooter() {
  return (
    <footer className="lp-ft" data-screen-label="Footer">
      <div className="wrap lp-ft-inner">
        <img className="lp-ft-logo" src={img('logo-horizontal-white.png')} alt="Xoco House Gallery" />
        <div className="lp-ft-legal">
          <a href={XH_BASE + 'privacy-policy.html'} target="_blank" rel="noopener">{T.privacy}</a>
          <a href={XH_BASE + 'terms-and-conditions.html'} target="_blank" rel="noopener">{T.terms}</a>
        </div>
        <span className="lp-ft-copy">{T.rights}</span>
      </div>
      <style>{`
        .lp-ft { background: var(--xh-black); color: var(--xh-bone); padding: 48px 0 100px; }
        .lp-ft-inner { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; }
        .lp-ft-logo { height: 26px; width: auto; }
        .lp-ft-legal { display: flex; gap: 28px; flex-wrap: wrap; }
        .lp-ft-legal a, .lp-ft-copy { font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(249,248,246,0.55); transition: color var(--dur); }
        .lp-ft-legal a:hover { color: var(--xh-bone); }
        @media (max-width: 760px) { .lp-ft { padding: 40px 0 96px; } .lp-ft-inner { flex-direction: column; align-items: flex-start; } }
      `}</style>
    </footer>
  );
}

// ---------- 7. Floating contact pill: text + call (always visible) ----------
function LpContactFloat() {
  return (
    <div className="lp-float" role="group" aria-label={T.floatGroup}>
      <a className="lp-float-btn" href={SMS_URL} aria-label={T.floatSmsAria} title="312-874-6699"
        onClick={() => trackSms('floating_button')}>
        <SmsIcon /><span>{T.floatSms}</span>
      </a>
      <span className="lp-float-sep" aria-hidden="true"></span>
      <a className="lp-float-btn" href={TEL_URL} aria-label={T.floatCallAria} title="312-874-6699"
        onClick={() => trackCall('floating_button')}>
        <PhoneIcon /><span>{T.floatCall}</span>
      </a>
      <style>{`
        .lp-float { position: fixed; right: 24px; bottom: 24px; z-index: 60; display: inline-flex; align-items: stretch;
          height: 56px; border-radius: 999px; overflow: hidden; background: var(--accent); color: var(--xh-bone);
          box-shadow: 0 10px 30px rgba(26,26,26,0.3); }
        .lp-float-btn { display: inline-flex; align-items: center; gap: 9px; padding: 0 22px; color: inherit;
          font-family: var(--font-sans); font-size: 13.5px; font-weight: 600; letter-spacing: 0.04em;
          transition: background var(--dur) var(--ease-soft); }
        .lp-float-btn:hover { background: rgba(26,26,26,0.16); }
        .lp-float-btn:focus-visible { outline: 2px solid var(--xh-bone); outline-offset: -5px; }
        .lp-float-btn svg { width: 20px; height: 20px; flex: 0 0 auto; }
        .lp-float-sep { width: 1px; margin: 13px 0; background: rgba(249,248,246,0.35); }
        @media (max-width: 760px) {
          .lp-float { right: 16px; bottom: calc(16px + env(safe-area-inset-bottom)); height: 54px; }
          .lp-float-btn { padding: 0 18px; }
        }
      `}</style>
    </div>
  );
}

function LandingPage() {
  React.useEffect(() => {
    const t = setTimeout(() => {
      document.querySelectorAll('.rise').forEach(el => el.classList.add('in'));
      if (window.initReveal) window.initReveal();
    }, 60);
    return () => clearTimeout(t);
  }, []);
  return (
    <React.Fragment>
      <main>
        <LpHero />
        <LpBenefits />
        <LpUrgency />
        <LpTestimonial />
        <LpFinalCta />
      </main>
      <LpFooter />
      <LpContactFloat />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<LandingPage />);
