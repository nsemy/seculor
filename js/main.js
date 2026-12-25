// Seculor — site script (no inline handlers, so the Content-Security-Policy can forbid inline scripts)
'use strict';

// ── CLICKJACKING ──────────────────────────────────────────────
// GitHub Pages cannot send frame-ancestors / X-Frame-Options, so a framed copy hides itself.
if (window.top !== window.self) {
  document.documentElement.style.display = 'none';
  try { window.top.location = window.self.location.href; } catch (e) { /* navigation blocked: stay hidden */ }
}

// ── ANALYTICS (loaded only after consent) ─────────────────────
const GA_ID = 'G-87LFL3P0KT';
let gaLoaded = false;
function loadGA() {
  if (gaLoaded) return;
  gaLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);
}
function clearGACookies() {
  const host = location.hostname.replace(/^www\./, '');
  document.cookie.split(';').forEach(c => {
    const name = c.split('=')[0].trim();
    if (name.indexOf('_ga') === 0) {
      ['', '; domain=.' + host, '; domain=' + location.hostname].forEach(d => {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    }
  });
}

// ── TRANSLATIONS ─────────────────────────────────────────────
const translations = {
  fr: {
    "meta.desc":"Seculor, cabinet de conseil en cybersécurité au Québec : plan de réponse aux incidents, gestion des vulnérabilités, gouvernance et conformité Loi 25. Services en français et en anglais.",
    "nav.label":"Navigation principale","hero.law":"Loi<br>25",
    "nav.offers":"Offres",
    "nav.about":"À propos",
    "about.tag":"Qui sommes-nous",
    "about.title":"Une expérience acquise sur le <em>terrain</em>",
    "about.p1":"Seculor a été fondée à Laval par Lorisson Otsem, spécialiste en cybersécurité et consultant principal.",
    "about.p2":"Son métier : enquêter sur les incidents de sécurité et y répondre. Cette pratique guide les plans, les priorités et les exercices que Seculor propose.",
    "about.n1":"5 ans",
    "about.d1":"En centre des opérations de sécurité (SOC)",
    "about.n2":"Plus de 15 ans",
    "about.d2":"En télécommunications et en réseaux",
    "about.d3":"Certifications en réponse aux incidents, en sécurité et en analyse SOC",
    "nav.faq":"FAQ",
    "why.tag":"Pourquoi maintenant",
    "why.title":"Trois raisons d'agir <em>cette année</em>",
    "why.k1":"Assurance cyber",
    "why.h1":"Votre assureur pose des questions précises",
    "why.p1":"Les questionnaires d'assurance cyber demandent de plus en plus un plan de réponse aux incidents documenté et testé. Sans lui, la prime grimpe ou la couverture est refusée.",
    "why.k2":"Loi 25",
    "why.h2":"Toutes les entreprises du Québec sont visées",
    "why.p2":"Responsable désigné, politiques, registre des incidents de confidentialité, évaluations des facteurs relatifs à la vie privée : les obligations sont en vigueur et la Commission d'accès à l'information peut sanctionner.",
    "why.k3":"Défense et aérospatiale",
    "why.h3":"La certification fédérale arrive dans les contrats",
    "why.p3":"Depuis l'été 2026, certains contrats de défense peuvent exiger la certification de niveau 1 du Programme canadien de certification en cybersécurité au moment de l'attribution. Mieux vaut s'y préparer avant de soumissionner.",
    "offers.tag":"Offres",
    "offers.title":"Des mandats <em>clairs</em>, adaptés à votre organisation",
    "o1.step":"Pour commencer",
    "o1.time":"2 semaines",
    "o1.name":"Diagnostic cyber express",
    "o1.desc":"Une photo claire de votre posture et des 10 risques à traiter en premier.",
    "o1.i1":"Entrevues avec la direction et les TI",
    "o1.i2":"Revue des contrôles NIST CSF et Loi 25",
    "o1.i3":"Rapport priorisé et feuille de route sur 12 mois",
    "offers.cta":"Demander ce mandat",
    "offers.popular":"Recommandé",
    "pick.label":"Quelle est votre priorité ?",
    "pick.1":"Savoir où nous en sommes",
    "pick.2":"Nous préparer à un incident",
    "pick.3":"Être accompagnés dans la durée",
    "o2.step":"Être prêt",
    "o2.time":"4 à 6 semaines",
    "o2.name":"Plan de réponse + exercice tabletop",
    "o2.desc":"Un plan que votre équipe connaît et a déjà pratiqué avant le jour J.",
    "o2.i1":"Plan de réponse et playbooks (rançongiciel, fraude, fuite de données)",
    "o2.i2":"Rôles, chaîne de décision et contacts d'urgence",
    "o2.i3":"Exercice de simulation d'une demi-journée avec la direction",
    "o3.step":"Dans la durée",
    "o3.time":"Mensuel",
    "o3.name":"Responsable sécurité à temps partiel",
    "o3.desc":"L'expertise d'un responsable de la sécurité de l'information (RSSI), sans embauche à temps plein.",
    "o3.i1":"Comité sécurité et tableau de bord mensuels",
    "o3.i2":"Suivi des vulnérabilités et des remédiations",
    "o3.i3":"Conformité Loi 25 et réponses aux assureurs",
    "faq.tag":"Questions fréquentes",
    "faq.title":"Avant de nous <em>appeler</em>",
    "faq.q1":"Comment est établi le coût d'un mandat ?",
    "faq.a1":"Après un premier échange, vous recevez une proposition écrite adaptée à votre taille et à vos besoins, avec un montant convenu d'avance. Pas de facturation surprise.",
    "faq.q3":"Travaillez-vous à distance ?",
    "faq.a3":"Oui, partout au Québec.",
    "faq.q4":"Nos informations restent-elles confidentielles ?",
    "faq.a4":"Oui. La confidentialité est au cœur de notre métier : vos documents ne servent qu'au mandat et ne sont conservés que le temps nécessaire.",
    "faq.q5":"Offrez-vous vos services en anglais ?",
    "faq.a5":"Oui. Tous nos mandats et livrables sont offerts en français ou en anglais.",
    "cta.title":"Parlons de votre situation",
    "cta.sub":"Un premier échange pour comprendre vos enjeux et définir vos priorités.",
    "cta.btn":"Réserver un appel",
    "nav.services":"Services","nav.approach":"Approche","nav.contact":"Contact","nav.cta":"Nous joindre",
    "hero.badge":"Conseil en cybersécurité",
    "hero.h1":"Préparez-vous avant qu'un incident ne <em>survienne</em>",
    "hero.sub":"Seculor accompagne les organisations du Québec dans la structuration de leur posture de cybersécurité — réponse aux incidents, gestion des vulnérabilités et gouvernance.",
    "hero.cta1":"Prendre rendez-vous","hero.cta2":"Nos services",
    "stats.n1":"Loi 25","stats.stat1":"Conformité québécoise intégrée","stats.n2":"FR · EN","stats.stat2":"Services bilingues","stats.n3":"48 h","stats.stat3":"Réponse en heures ouvrables",
    "services.tag":"Services","services.title":"Trois piliers pour une cybersécurité <em>robuste</em>",
    "s1.name":"Plan de réponse aux incidents",
    "s1.desc":"Élaboration d'un plan structuré pour détecter, contenir et récupérer efficacement lors d'un incident de sécurité.",
    "s1.i1":"Développement de playbooks par type d'incident","s1.i2":"Définition des rôles et chaîne de commandement",
    "s1.i3":"Exercices de simulation (tabletop)","s1.i4":"Post-mortem et amélioration continue",
    "s2.name":"Gestion des vulnérabilités",
    "s2.desc":"Programme cyclique d'identification, de priorisation et de remédiation des vulnérabilités de votre environnement.",
    "s2.i1":"Évaluation de la surface d'attaque","s2.i2":"Priorisation basée sur le risque (CVSS, EPSS)",
    "s2.i3":"Suivi des remédiations et reporting","s2.i4":"Intégration avec vos outils existants",
    "s3.name":"Gouvernance de la cybersécurité",
    "s3.desc":"Cadre de gouvernance alignant la cybersécurité avec vos objectifs d'affaires et obligations réglementaires.",
    "s3.i1":"Politiques et cadres de sécurité (NIST, ISO 27001)","s3.i2":"Évaluation des risques et cartographie",
    "s3.i3":"Conformité réglementaire (Loi 25)","s3.i4":"Formation et sensibilisation des équipes",
    "approach.tag":"Approche","approach.title":"Une méthode <em>rigoureuse</em> et pragmatique",
    "step1.title":"Diagnostic initial","step1.desc":"Compréhension de votre posture actuelle, de vos actifs critiques et de vos lacunes prioritaires.",
    "step2.title":"Conception sur mesure","step2.desc":"Élaboration de livrables adaptés à votre taille, secteur et contraintes réglementaires.",
    "step3.title":"Mise en œuvre et transfert","step3.desc":"Déploiement des solutions avec formation de vos équipes pour une autonomie durable.",
    "step4.title":"Suivi et amélioration","step4.desc":"Révision périodique et adaptation aux nouvelles menaces émergentes.",
    "quote.text":"\"La question n'est pas de savoir si vous serez ciblé — mais si vous serez prêt.\"",
    "quote.cite":"— Philosophie Seculor",
    "trust.nist":"Cybersecurity Framework","trust.iso":"Gestion de la sécurité","trust.loi":"Conformité Québec","trust.cis":"Bonnes pratiques","trust.note":"Cadres de référence utilisés dans notre approche.",
    "contact.tag":"Contact","contact.title":"Évaluons votre <em>posture</em> ensemble",
    "contact.intro":"Contactez-nous directement ou ouvrez le formulaire pour prendre rendez-vous. Nous vous répondrons dans les 48 heures ouvrables.",
    "contact.btn":"Ouvrir le formulaire de contact",
    "form.modal.title":"Prendre rendez-vous",
    "footer.copy":"© {year} Seculor. Tous droits réservés.","footer.privacy":"Politique de confidentialité","footer.cookies":"Gérer les cookies","nav.menu":"Ouvrir le menu","skip":"Aller au contenu","form.fallback":"Le formulaire ne s'affiche pas ? Écrivez-nous à ","close":"Fermer",
    "privacy.title":"Politique de confidentialité","privacy.close":"Fermer",
    "cookie.text":"Avec votre accord, nous utilisons Google Analytics pour mesurer l'audience de ce site. Aucune donnée personnelle n'est vendue. Vous pouvez changer d'avis à tout moment. Détails dans notre ",
    "cookie.link":"Politique de confidentialité","cookie.accept":"Accepter","cookie.decline":"Refuser"
  },
  en: {
    "meta.desc":"Seculor, a cybersecurity consulting firm in Québec: incident response plans, vulnerability management, governance and Law 25 compliance. Services in English and French.",
    "nav.label":"Main navigation","hero.law":"Law<br>25",
    "nav.offers":"Offers",
    "nav.about":"About",
    "about.tag":"About us",
    "about.title":"Experience gained in the <em>field</em>",
    "about.p1":"Seculor was founded in Laval by Lorisson Otsem, cybersecurity specialist and principal consultant.",
    "about.p2":"The day-to-day work: investigating security incidents and responding to them. That practice guides the plans, priorities and exercises Seculor offers.",
    "about.n1":"5 years",
    "about.d1":"In a security operations centre (SOC)",
    "about.n2":"15+ years",
    "about.d2":"In telecommunications and networking",
    "about.d3":"Certifications in incident handling, security and SOC analysis",
    "nav.faq":"FAQ",
    "why.tag":"Why now",
    "why.title":"Three reasons to act <em>this year</em>",
    "why.k1":"Cyber insurance",
    "why.h1":"Your insurer is asking specific questions",
    "why.p1":"Cyber insurance questionnaires increasingly require a documented, tested incident response plan. Without one, premiums rise or coverage is denied.",
    "why.k2":"Law 25",
    "why.h2":"Every Québec business is covered",
    "why.p2":"A designated privacy officer, policies, a confidentiality incident register, privacy impact assessments: the obligations are in force and the Commission d'accès à l'information can impose penalties.",
    "why.k3":"Defence and aerospace",
    "why.h3":"Federal certification is reaching contracts",
    "why.p3":"Since summer 2026, certain defence contracts may require Level 1 of the Canadian Program for Cyber Security Certification at contract award. It pays to prepare before you bid.",
    "offers.tag":"Offers",
    "offers.title":"<em>Clear</em> engagements tailored to your organization",
    "offers.cta":"Request this engagement",
    "offers.popular":"Recommended",
    "pick.label":"What is your priority?",
    "pick.1":"Know where we stand",
    "pick.2":"Prepare for an incident",
    "pick.3":"Get ongoing support",
    "o1.step":"Start here",
    "o1.time":"2 weeks",
    "o1.name":"Rapid Cyber Assessment",
    "o1.desc":"A clear picture of your posture and the 10 risks to address first.",
    "o1.i1":"Interviews with management and IT",
    "o1.i2":"Review of NIST CSF and Law 25 controls",
    "o1.i3":"Prioritized report and 12-month roadmap",
    "o2.step":"Be ready",
    "o2.time":"4 to 6 weeks",
    "o2.name":"Response Plan + Tabletop Exercise",
    "o2.desc":"A plan your team knows and has already practised before an incident hits.",
    "o2.i1":"Response plan and playbooks (ransomware, fraud, data breach)",
    "o2.i2":"Roles, decision chain and emergency contacts",
    "o2.i3":"Half-day simulation exercise with leadership",
    "o3.step":"Ongoing",
    "o3.time":"Monthly",
    "o3.name":"Part-Time Security Lead",
    "o3.desc":"The expertise of a Chief Information Security Officer (CISO), without a full-time hire.",
    "o3.i1":"Monthly security committee and dashboard",
    "o3.i2":"Vulnerability and remediation tracking",
    "o3.i3":"Law 25 compliance and insurer questionnaires",
    "faq.tag":"Frequently asked questions",
    "faq.title":"Before you <em>call</em>",
    "faq.q1":"How is the cost of an engagement set?",
    "faq.a1":"After a first conversation, you receive a written proposal tailored to your size and needs, with an amount agreed upfront. No surprise billing.",
    "faq.q3":"Do you work remotely?",
    "faq.a3":"Yes, anywhere in Québec.",
    "faq.q4":"Does our information stay confidential?",
    "faq.a4":"Yes. Confidentiality is at the core of our work: your documents are used only for the engagement and kept only as long as needed.",
    "faq.q5":"Do you offer services in English?",
    "faq.a5":"Yes. All our engagements and deliverables are available in French or English.",
    "cta.title":"Let's talk about your situation",
    "cta.sub":"A first conversation to understand your challenges and set your priorities.",
    "cta.btn":"Book a call",
    "nav.services":"Services","nav.approach":"Approach","nav.contact":"Contact","nav.cta":"Get in Touch",
    "hero.badge":"Cybersecurity Consulting",
    "hero.h1":"Be ready before an incident <em>strikes</em>",
    "hero.sub":"Seculor helps organizations in Québec build a solid cybersecurity posture — incident response, vulnerability management, and governance.",
    "hero.cta1":"Book a Meeting","hero.cta2":"Our Services",
    "stats.n1":"Law 25","stats.stat1":"Québec compliance built in","stats.n2":"FR · EN","stats.stat2":"Bilingual services","stats.n3":"48 h","stats.stat3":"Reply time in business hours",
    "services.tag":"Services","services.title":"Three pillars for <em>robust</em> cybersecurity",
    "s1.name":"Incident Response Plan",
    "s1.desc":"Development of a structured plan to effectively detect, contain, and recover from a security incident.",
    "s1.i1":"Playbook development by incident type","s1.i2":"Role definition and chain of command",
    "s1.i3":"Tabletop simulation exercises","s1.i4":"Post-mortem and continuous improvement",
    "s2.name":"Vulnerability Management",
    "s2.desc":"A cyclical program for identifying, prioritizing, and remediating vulnerabilities across your environment.",
    "s2.i1":"Attack surface assessment","s2.i2":"Risk-based prioritization (CVSS, EPSS)",
    "s2.i3":"Remediation tracking and reporting","s2.i4":"Integration with your existing tools",
    "s3.name":"Cybersecurity Governance",
    "s3.desc":"A governance framework aligning cybersecurity with your business objectives and regulatory obligations.",
    "s3.i1":"Security policies and frameworks (NIST, ISO 27001)","s3.i2":"Risk assessment and mapping",
    "s3.i3":"Regulatory compliance (Law 25)","s3.i4":"Team training and awareness",
    "approach.tag":"Approach","approach.title":"A <em>rigorous</em> and pragmatic method",
    "step1.title":"Initial Assessment","step1.desc":"Understanding your current posture, critical assets, and priority gaps.",
    "step2.title":"Tailored Design","step2.desc":"Developing deliverables adapted to your size, industry, and regulatory constraints.",
    "step3.title":"Implementation & Transfer","step3.desc":"Deploying solutions with team training to ensure lasting independence.",
    "step4.title":"Monitoring & Improvement","step4.desc":"Periodic review and adaptation to new and emerging threats.",
    "quote.text":"\"The question is not whether you will be targeted — but whether you will be ready.\"",
    "quote.cite":"— Seculor Philosophy",
    "trust.nist":"Cybersecurity Framework","trust.iso":"Security Management","trust.loi":"Québec Compliance","trust.cis":"Best Practices","trust.note":"Reference frameworks used in our approach.",
    "contact.tag":"Contact","contact.title":"Let's assess your <em>posture</em> together",
    "contact.intro":"Contact us directly or open the form to schedule a meeting. We will respond within 48 business hours.",
    "contact.btn":"Open Contact Form",
    "form.modal.title":"Book a Meeting",
    "footer.copy":"© {year} Seculor. All rights reserved.","footer.privacy":"Privacy Policy","footer.cookies":"Manage cookies","nav.menu":"Open menu","skip":"Skip to content","form.fallback":"Form not loading? Email us at ","close":"Close",
    "privacy.title":"Privacy Policy","privacy.close":"Close",
    "cookie.text":"With your consent, we use Google Analytics to measure site traffic. No personal data is sold. You can change your mind at any time. Details in our ",
    "cookie.link":"Privacy Policy","cookie.accept":"Accept","cookie.decline":"Decline"
  }
};

// ── LANGUAGE ─────────────────────────────────────────────────
const YEAR = String(new Date().getFullYear());
let currentLang = 'fr';

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const t = translations[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (t[k] !== undefined) el.textContent = t[k].replace('{year}', YEAR);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const k = el.getAttribute('data-i18n-html');
    if (t[k] !== undefined) el.innerHTML = t[k];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const k = el.getAttribute('data-i18n-aria');
    if (t[k] !== undefined) el.setAttribute('aria-label', t[k]);
  });
  document.querySelector('meta[name="description"]').setAttribute('content', t['meta.desc']);
  document.title = lang === 'fr' ? 'Seculor — Conseil en cybersécurité au Québec' : 'Seculor — Cybersecurity Consulting in Québec';
  ['fr', 'en'].forEach(l => {
    const b = document.getElementById('btn-' + l);
    b.classList.toggle('active', l === lang);
    b.setAttribute('aria-pressed', String(l === lang));
  });
  const formFr = document.getElementById('form-fr');
  const formEn = document.getElementById('form-en');
  formFr.classList.toggle('is-hidden', lang !== 'fr');
  formEn.classList.toggle('is-hidden', lang !== 'en');
  if (document.getElementById('form-modal').classList.contains('visible')) loadForm();
  updateCookieBanner(lang);
  if (document.getElementById('privacy-modal').classList.contains('visible')) renderPrivacy(lang);
}

function setLang(lang) {
  if (lang === currentLang || !translations[lang]) return;
  try { localStorage.setItem('seculor_lang', lang); } catch (e) { /* storage blocked */ }
  document.body.classList.add('lang-switching');
  setTimeout(() => { applyLang(lang); document.body.classList.remove('lang-switching'); }, 150);
}

function initialLang() {
  const param = new URLSearchParams(location.search).get('lang');
  if (param === 'en' || param === 'fr') return param;
  try {
    const saved = localStorage.getItem('seculor_lang');
    if (saved === 'en' || saved === 'fr') return saved;
  } catch (e) { /* storage blocked */ }
  return 'fr';
}

// ── NAV ───────────────────────────────────────────────────────
const mainNav = document.getElementById('main-nav');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let scrollQueued = false;
function onScroll() {
  scrollQueued = false;
  mainNav.classList.toggle('scrolled', window.scrollY > 60);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  mainNav.style.setProperty('--progress', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
  // The menu link of the section being read is highlighted
  const line = window.innerHeight * 0.4;
  let current = '';
  document.querySelectorAll('main section[id]').forEach(sec => {
    if (sec.getBoundingClientRect().top <= line) current = sec.id;
  });
  if (max > 0 && window.scrollY >= max - 4) current = 'contact';
  document.querySelectorAll('#nav-links a').forEach(a => {
    if (a.getAttribute('href') === '#' + current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  // Each step lights up as it is reached
  document.querySelectorAll('.step').forEach(step => {
    step.classList.toggle('reached', step.getBoundingClientRect().top < window.innerHeight * 0.65);
  });
}
function queueScroll() {
  if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(onScroll); }
}
window.addEventListener('scroll', queueScroll, { passive: true });
window.addEventListener('resize', queueScroll);

function toggleMenu(force) {
  const links = document.getElementById('nav-links');
  const btn = document.getElementById('menu-toggle');
  const open = typeof force === 'boolean' ? force : !links.classList.contains('open');
  links.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', String(open));
}

// ── SCROLL REVEAL ─────────────────────────────────────────────
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => el.classList.add('revealed'));
}

// Once a card has appeared, its entrance delay must not slow down its hover effects
document.addEventListener('transitionend', e => {
  if (e.propertyName === 'opacity' && e.target.classList.contains('revealed')) e.target.classList.add('settled');
});

// ── POINTER EFFECTS (mouse only) ──────────────────────────────
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const hero = document.querySelector('.hero');
  const visual = document.querySelector('.hero-visual');
  hero.addEventListener('pointermove', e => {
    if (reducedMotion.matches) return;
    const r = hero.getBoundingClientRect();
    visual.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    visual.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  });
  document.querySelectorAll('.why-card, .service-card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });
}

// ── OFFER PICKER ──────────────────────────────────────────────
function pickOffer(btn) {
  const chosen = btn.getAttribute('aria-pressed') === 'true' ? null : btn.getAttribute('data-offer');
  document.querySelectorAll('.pick').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-offer') === chosen)));
  document.querySelector('.offers-grid').classList.toggle('picking', chosen !== null);
  document.querySelectorAll('.offer-card').forEach(card => {
    card.classList.toggle('featured', card.id === (chosen || 'offre-2')); // offer 2 is featured by default
  });
  // On narrow screens the cards are stacked, so bring the chosen one into view
  if (chosen && window.innerWidth <= 720) {
    document.getElementById(chosen).scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
  }
}

// ── MODALS ────────────────────────────────────────────────────
let lastFocus = null;
function showModal(overlayId, modalId) {
  lastFocus = document.activeElement;
  document.getElementById(overlayId).classList.add('visible');
  const m = document.getElementById(modalId);
  m.classList.add('visible');
  m.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  const closeBtn = m.querySelector('[data-action^="close"]');
  if (closeBtn) closeBtn.focus();
}
function hideModal(overlayId, modalId) {
  const m = document.getElementById(modalId);
  if (!m.classList.contains('visible')) return;
  document.getElementById(overlayId).classList.remove('visible');
  m.classList.remove('visible');
  m.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (lastFocus && lastFocus.focus) lastFocus.focus();
}

// The Google Forms iframes load only when the form is opened (faster first page load).
function loadForm() {
  const f = document.getElementById(currentLang === 'en' ? 'form-en' : 'form-fr');
  if (!f.getAttribute('src')) f.setAttribute('src', f.getAttribute('data-src'));
}
function openForm() { toggleMenu(false); loadForm(); showModal('form-overlay', 'form-modal'); }
function closeForm() { hideModal('form-overlay', 'form-modal'); }

const privacyContent = {
  fr: `<h3>1. Responsable de la protection des renseignements personnels</h3><p>Seculor est responsable des renseignements personnels collectés via <strong>seculor.ca</strong>. Conformément à la <em>Loi 25</em>, la fonction de responsable de la protection des renseignements personnels est exercée par la personne ayant la plus haute autorité au sein de Seculor. Pour la joindre : <a href="mailto:info@seculor.ca">info@seculor.ca</a> | 514-951-7642.</p>
  <h3>2. Données collectées</h3><ul><li><strong>Navigation (Google Analytics 4, seulement avec votre consentement)</strong> : pages visitées, durée, pays, appareil, source du trafic, associés à un identifiant pseudonyme. Google Analytics 4 ne conserve pas les adresses IP.</li><li><strong>Formulaire de contact</strong> : nom, courriel, téléphone, message (Google Forms).</li></ul>
  <h3>3. Finalité</h3><ul><li>Analyser l'audience et améliorer le site</li><li>Répondre à vos demandes</li><li>Assurer la sécurité du site</li></ul>
  <h3>4. Base juridique — Loi 25</h3><p>Nous collectons vos données sur la base de votre consentement explicite, conformément à la <em>Loi 25</em> du Québec. Vous pouvez le retirer à tout moment.</p>
  <h3>5. Cookies</h3><p>Les cookies Google Analytics ne sont déposés qu'après votre consentement. Vous pouvez le retirer à tout moment avec le lien « Gérer les cookies » en bas de page, ou dans les paramètres de votre navigateur.</p>
  <h3>6. Partage</h3><p>Nous ne vendons jamais vos données. Elles sont transmises à <strong>Google LLC</strong> uniquement pour Analytics et Google Forms, et peuvent donc être hébergées à l'extérieur du Québec. Voir : <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></p>
  <h3>7. Conservation</h3><p>Google Analytics : 14 mois. Formulaire : durée nécessaire au traitement de votre demande.</p>
  <h3>8. Vos droits</h3><p>Accès, correction, suppression, retrait du consentement, plainte à la Commission d'accès à l'information du Québec (CAI). Contact : <a href="mailto:info@seculor.ca">info@seculor.ca</a></p>
  <h3>9. Sécurité</h3><p>Mesures appropriées de protection contre tout accès non autorisé.</p>
  <h3>10. Modifications</h3><p><em>Dernière mise à jour : décembre 2026</em></p>`,
  en: `<h3>1. Person in Charge of Personal Information</h3><p>Seculor is responsible for personal information collected through <strong>seculor.ca</strong>. In accordance with <em>Law 25</em>, the person with the highest authority at Seculor acts as the person in charge of the protection of personal information. Contact: <a href="mailto:info@seculor.ca">info@seculor.ca</a> | 514-951-7642.</p>
  <h3>2. Data Collected</h3><ul><li><strong>Browsing (Google Analytics 4, only with your consent)</strong>: pages, duration, country, device, traffic source, linked to a pseudonymous identifier. Google Analytics 4 does not store IP addresses.</li><li><strong>Contact form</strong>: name, email, phone, message (Google Forms).</li></ul>
  <h3>3. Purpose</h3><ul><li>Analyze audience and improve the site</li><li>Respond to your inquiries</li><li>Ensure site security</li></ul>
  <h3>4. Legal Basis — Law 25</h3><p>We collect your data based on explicit consent, in accordance with Québec's <em>Law 25</em>. You may withdraw at any time.</p>
  <h3>5. Cookies</h3><p>Google Analytics cookies are set only after you consent. You can withdraw consent at any time with the "Manage cookies" link at the bottom of the page, or in your browser settings.</p>
  <h3>6. Sharing</h3><p>We never sell your data. Shared only with <strong>Google LLC</strong> for Analytics and Google Forms, and may therefore be stored outside Québec. See: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">policies.google.com/privacy</a></p>
  <h3>7. Retention</h3><p>Google Analytics: 14 months. Contact form: as long as needed to process your request.</p>
  <h3>8. Your Rights</h3><p>Access, correction, deletion, consent withdrawal, complaint to the Commission d'accès à l'information du Québec (CAI). Contact: <a href="mailto:info@seculor.ca">info@seculor.ca</a></p>
  <h3>9. Security</h3><p>Appropriate measures to protect against unauthorized access.</p>
  <h3>10. Changes</h3><p><em>Last updated: December 2026</em></p>`
};
function renderPrivacy(lang) { document.getElementById('privacy-body').innerHTML = privacyContent[lang]; }
function openPrivacy() { renderPrivacy(currentLang); showModal('privacy-overlay', 'privacy-modal'); }
function closePrivacy() { hideModal('privacy-overlay', 'privacy-modal'); }

// ── COOKIE CONSENT ────────────────────────────────────────────
function getConsent() { try { return localStorage.getItem('seculor_consent'); } catch (e) { return null; } }
function setConsent(v) { try { localStorage.setItem('seculor_consent', v); } catch (e) { /* storage blocked */ } }

function updateCookieBanner(lang) {
  const t = translations[lang];
  const p = document.getElementById('cookie-text');
  p.textContent = t['cookie.text'];
  const link = document.createElement('button');
  link.type = 'button';
  link.className = 'cookie-link-btn';
  link.setAttribute('data-action', 'open-privacy');
  link.textContent = t['cookie.link'];
  p.appendChild(link);
  p.appendChild(document.createTextNode('.'));
  document.getElementById('cookie-accept-btn').textContent = t['cookie.accept'];
  document.getElementById('cookie-decline-btn').textContent = t['cookie.decline'];
}
function showBanner() {
  const b = document.getElementById('cookie-banner');
  b.classList.remove('is-hidden');
  requestAnimationFrame(() => b.classList.add('visible'));
}
function hideBanner() {
  const b = document.getElementById('cookie-banner');
  b.classList.remove('visible');
  setTimeout(() => b.classList.add('is-hidden'), 450);
}
function acceptCookies() { setConsent('accepted'); hideBanner(); loadGA(); }
function declineCookies() {
  const wasAccepted = getConsent() === 'accepted';
  setConsent('declined');
  hideBanner();
  clearGACookies();
  if (wasAccepted && gaLoaded) location.reload(); // stop the analytics script already running
}

// ── EVENTS (delegated) ────────────────────────────────────────
const actions = {
  'open-form': openForm,
  'close-form': closeForm,
  'open-privacy': openPrivacy,
  'close-privacy': closePrivacy,
  'accept-cookies': acceptCookies,
  'decline-cookies': declineCookies,
  'manage-cookies': showBanner,
  'toggle-menu': () => toggleMenu(),
  'pick-offer': pickOffer,
  'set-lang': el => setLang(el.getAttribute('data-lang')),
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (el && actions[el.getAttribute('data-action')]) {
    e.preventDefault();
    actions[el.getAttribute('data-action')](el);
    return;
  }
  // Close the mobile menu after following an in-page link
  if (e.target.closest('#nav-links a')) toggleMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePrivacy(); closeForm(); toggleMenu(false); }
});

// ── INIT ──────────────────────────────────────────────────────
document.documentElement.classList.remove('no-js');
if (getConsent() === 'accepted') loadGA();
applyLang(initialLang());
onScroll();
if (!getConsent()) setTimeout(showBanner, 900);
document.querySelectorAll('.hero .reveal').forEach(el => setTimeout(() => el.classList.add('revealed'), 100));
