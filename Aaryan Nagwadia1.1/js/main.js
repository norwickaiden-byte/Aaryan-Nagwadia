/* Shared navigation, page rendering and motion behavior for every page. */
(() => {
  "use strict";

  // To add a page: create an HTML entry with its data-page key, then register its title, nav item and renderer below.
  const pageInfo = {
    home: { title: "A considered perspective on commerce.", eyebrow: "Home", subtitle: "Commerce Student" },
    about: { title: "A curious mind, grounded in finance.", eyebrow: "About Me", subtitle: "The person behind the profile" },
    presence: { title: "Thoughtful presence. Purposeful contribution.", eyebrow: "My Presence", subtitle: "How I show up and work with others" },
    experience: { title: "Learning through meaningful work.", eyebrow: "Experience", subtitle: "Roles, projects and practical learning" },
    activities: { title: "Curiosity beyond the curriculum.", eyebrow: "Co-Curricular Activities", subtitle: "Interests that broaden my perspective" },
    sports: { title: "Discipline, teamwork and steady progress.", eyebrow: "Sports Activities", subtitle: "The lessons I carry beyond the field" },
    contact: { title: "Let us begin a conversation.", eyebrow: "Contact", subtitle: "Open to thoughtful connections and opportunities" }
  };
  const navigation = [
    ["home", "Home", "index.html"], ["about", "About", "about.html"],
    ["presence", "Presence", "presence.html"], ["experience", "Experience", "experience.html"],
    ["activities", "Activities", "activities.html"], ["sports", "Sports", "sports.html"],
    ["contact", "Contact", "contact.html"]
  ];
  const iconMarkup = {
    briefcase: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/></svg>',
    users: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm6-7.8a4 4 0 0 1 0 7.6m2 4.2a4 4 0 0 1 3 3.9V21"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21h8m-4-4v4m-5-18h10v5a5 5 0 0 1-10 0V3Zm0 3H3v2a5 5 0 0 0 5 5m8-7h5v2a5 5 0 0 1-5 5"/></svg>',
    activity: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>'
  };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const safeUrl = (value) => /^https:\/\//i.test(value) ? value : "#";
  const getInitials = (name) => name === "[Your Name]" ? "YN" : name.trim().split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  const icon = (name) => iconMarkup[name] || escapeHtml(name || "");
  const socialUrl = (value) => {
    const markdownLink = String(value || "").match(/^\[([^\]]+)\]\((https:\/\/[^)]+)\)$/);
    const url = markdownLink ? markdownLink[2] : String(value || "");
    return /^https:\/\/[\w.-]+(?:\/[^\s]*)?$/i.test(url) ? url : "";
  };
  const reveal = (index = 0) => `data-reveal style="--reveal-delay:${Math.min(index, 6) * 90}ms"`;
  const heading = (eyebrow, title, subtitle = "") => `<div class="section-heading" ${reveal()}><p class="eyebrow">${escapeHtml(eyebrow)}</p><h1>${escapeHtml(title)}</h1>${subtitle ? `<p class="section-subtitle">${escapeHtml(subtitle)}</p>` : ""}</div>`;
  const page = document.body.dataset.page || "home";
  const info = pageInfo[page] || pageInfo.home;

  function renderNavigation() {
    const nav = document.getElementById("site-navigation");
    nav.innerHTML = `<a class="brand" href="index.html" aria-label="${escapeHtml(profile.name)} home"><span class="brand-mark">N1.</span><span>${escapeHtml(profile.name)}</span></a><button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-navigation"><span></span><span></span><span></span></button><nav class="primary-navigation" id="primary-navigation" aria-label="Main navigation"><ul>${navigation.map(([key, label, href]) => `<li><a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}</ul></nav>`;
    nav.querySelector(".menu-toggle").addEventListener("click", (event) => {
      const button = event.currentTarget;
      const expanded = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!expanded));
      button.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
      nav.querySelector(".primary-navigation").classList.toggle("is-open", !expanded);
    });
  }

  function renderFooter() {
    document.getElementById("site-footer").innerHTML = `<div class="footer-inner"><a class="footer-name" href="index.html">${escapeHtml(profile.name)}</a><p>${escapeHtml(profile.title)}</p><p class="footer-note">© <span id="current-year"></span> ${escapeHtml(profile.name)}. All rights reserved.</p></div>`;
    document.getElementById("current-year").textContent = new Date().getFullYear();
  }

  function renderHome() {
    return `<section class="hero page-width"><div class="hero-copy"><p class="eyebrow" ${reveal()}>A personal profile</p><p class="hero-kicker" ${reveal(1)}>${escapeHtml(profile.title)}</p><h1 ${reveal(2)}>${escapeHtml(profile.name)}</h1><p class="hero-tagline" ${reveal(3)}><span class="typing-text">${escapeHtml(profile.tagline)}</span><span class="typing-cursor" aria-hidden="true"></span></p><p class="hero-summary" ${reveal(4)}>${escapeHtml(profile.about.split(".")[0] + ".")}</p><div class="hero-actions" ${reveal(5)}><a class="button button-primary" href="about.html">Discover my story <span aria-hidden="true">↗</span></a><a class="button button-quiet" href="contact.html">Get in touch</a></div></div><div class="hero-portrait" ${reveal(2)}><div class="portrait-frame"><img src="${escapeHtml(profile.photo)}" alt="${escapeHtml(profile.photoAlt)}" onerror="this.onerror=null;this.src='images/photo-placeholder.svg'"></div><span class="portrait-index" aria-hidden="true">01</span></div><div class="hero-rule" aria-hidden="true"></div></section><section class="highlights page-width" aria-labelledby="highlights-title"><div class="highlights-heading"><p class="eyebrow">A few defining strengths</p><h2 id="highlights-title">A foundation for what comes next.</h2></div><div class="highlight-list">${profile.highlights.map((item, index) => `<div class="highlight-item" ${reveal(index)}><span class="highlight-number">0${index + 1}</span><div><strong>${escapeHtml(item.title)}</strong><p>${escapeHtml(item.text)}</p></div></div>`).join("")}</div></section><section class="growth-section page-width" aria-labelledby="growth-title" ${reveal()}><div class="growth-heading"><div><p class="eyebrow">Looking ahead</p><h2 id="growth-title">A steady rise, built year by year.</h2></div><p>An illustrative view of the direction I am working toward—not a numerical score.</p></div><div class="growth-chart"><svg viewBox="0 0 800 282" role="img" aria-labelledby="growth-chart-title growth-chart-description"><title id="growth-chart-title">Personal growth trajectory from 2024 to 2027</title><desc id="growth-chart-description">An upward curve marks a path from foundation in 2024 through practice and momentum to the next horizon in 2027.</desc><defs><linearGradient id="growth-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#b89355" stop-opacity=".24"/><stop offset="100%" stop-color="#b89355" stop-opacity="0"/></linearGradient></defs><g class="growth-grid" aria-hidden="true"><path d="M40 70H760M40 124H760M40 178H760M40 232H760"/></g><path class="growth-area" d="M64 205 C138 197 207 182 285 168 S438 127 508 112 S665 74 738 48 L738 232 L64 232 Z" aria-hidden="true"/><path class="growth-line" pathLength="1" d="M64 205 C138 197 207 182 285 168 S438 127 508 112 S665 74 738 48" aria-hidden="true"/><g class="growth-points" aria-hidden="true"><circle cx="64" cy="205" r="5"/><circle cx="285" cy="168" r="5"/><circle cx="508" cy="112" r="5"/><circle cx="738" cy="48" r="5"/></g><g class="growth-years" aria-hidden="true"><text x="64" y="266">2024</text><text x="285" y="266">2025</text><text x="508" y="266">2026</text><text x="738" y="266">2027</text></g></svg></div><div class="growth-stages"><div><span>2024</span><strong>Foundation</strong></div><div><span>2025</span><strong>Practice</strong></div><div><span>2026</span><strong>Momentum</strong></div><div><span>2027</span><strong>Next horizon</strong></div></div></section><section class="home-outro page-width" ${reveal()}><p class="eyebrow">Explore further</p><h2>Intentional growth, in and beyond the classroom.</h2><a class="text-link" href="experience.html">View my experience <span aria-hidden="true">→</span></a></section>`;
  }

  function renderAbout() {
    return `<section class="page-width interior-page">${heading("About Me", "A curious mind, grounded in commerce.", "The person behind the profile") }<div class="about-layout"><div class="prose-block" ${reveal(1)}><p class="lead-copy">${escapeHtml(profile.about)}</p></div><aside class="about-aside" ${reveal(2)}><div class="about-portrait"><img src="images/about-photo.jpg" alt="Aaryan wearing a suit" loading="lazy"></div><div class="fact-card"><p class="eyebrow">At a glance</p><div class="fact-row"><span>Age</span><strong>${escapeHtml(profile.age)}</strong></div><div class="fact-row"><span>Field</span><strong>${escapeHtml(profile.title)}</strong></div></div></aside></div><section class="education-section"><div class="subsection-heading" ${reveal()}><p class="eyebrow">Academic foundation</p><h2>Education</h2></div><div class="education-list"><article class="education-item" ${reveal()}><span class="timeline-marker" aria-hidden="true"></span><div><h3>${escapeHtml(profile.education)}</h3></div></article></div></section><section class="about-interests" ${reveal()}><p class="eyebrow">Fields of interest</p><div class="interest-list">${profile.aboutInterests.map((interest) => `<span>${escapeHtml(interest)}</span>`).join("")}</div></section><blockquote class="pull-quote about-quote" ${reveal()}><span aria-hidden="true">“</span><div><p>${escapeHtml(profile.aboutQuote)}</p><cite>Guiding principle</cite></div></blockquote></section>`;
  }

  function renderPresence() {
    return `<section class="page-width interior-page">${heading(info.eyebrow, info.title, info.subtitle)}<p class="presence-intro lead-copy" ${reveal(1)}>${escapeHtml(profile.presence.intro)}</p><div class="quality-grid">${profile.presence.traits.map((item, index) => `<article class="quality-item" ${reveal(index)}><span class="quality-index">0${index + 1}</span><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.text)}</p></article>`).join("")}</div><blockquote class="pull-quote" ${reveal()}><span aria-hidden="true">“</span><p>Professional presence is built in the details: preparation, generosity and the quality of one's attention.</p></blockquote></section>`;
  }

  function renderExperience() {
    return `<section class="page-width interior-page">${heading(info.eyebrow, info.title, info.subtitle)}<div class="timeline">${profile.experience.map((item, index) => `<article class="timeline-item" ${reveal(index)}><span class="timeline-marker" aria-hidden="true"></span><div class="timeline-content"><p class="item-period">${escapeHtml(item.period)}</p><h2>${escapeHtml(item.role)}</h2><p class="item-organisation">${escapeHtml(item.place)}</p><p>${escapeHtml(item.description)}</p></div></article>`).join("")}</div><p class="editorial-note" ${reveal()}>Each experience is an opportunity to turn sound principles into considered action.</p></section>`;
  }

  function renderCards(items, includeAchievement = false) {
    return `<div class="activity-grid">${items.map((item, index) => `<article class="activity-card" ${reveal(index)}><span class="activity-icon">${icon(item.icon)}</span><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.text)}</p>${includeAchievement && item.achievement ? `<p class="achievement"><span>Achievement</span>${escapeHtml(item.achievement)}</p>` : ""}</article>`).join("")}</div>`;
  }

  function renderActivities() {
    return `<section class="page-width interior-page">${heading(info.eyebrow, "Curiosity beyond the curriculum.", info.subtitle)}<p class="section-intro" ${reveal(1)}>My interests beyond formal study nurture perspective, initiative and a lasting appreciation for learning alongside others.</p>${renderCards(profile.activities)}</section>`;
  }

  function renderSports() {
    return `<section class="page-width interior-page">${heading(info.eyebrow, info.title, info.subtitle)}<p class="section-intro" ${reveal(1)}>Sport has a distinctive way of teaching patience, resilience and respect for the collective effort behind every result.</p>${renderCards(profile.sports, true)}</section>`;
  }

  function renderContact() {
    const socialLinks = Object.entries(profile.social || {}).map(([network, value]) => {
      const url = socialUrl(value);
      if (!url) return "";
      const label = network === "linkedin" ? "LinkedIn" : network.charAt(0).toUpperCase() + network.slice(1);
      return `<a class="social-link" href="${escapeHtml(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
    }).join("");
    return `<section class="page-width interior-page contact-page">${heading(info.eyebrow, info.title, info.subtitle)}<div class="contact-layout"><div class="contact-copy" ${reveal(1)}><p class="lead-copy">I welcome thoughtful conversations about finance, legal structures, politics, philosophy, and any subject that brings meaningful value to our lives.</p><div class="contact-detail"><span class="eyebrow">Email</span><a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a></div>${socialLinks ? `<div class="social-list" aria-label="Social profiles">${socialLinks}</div>` : ""}</div><aside class="contact-card" ${reveal(2)}><p class="eyebrow">A note, a question, a possibility</p><h2>Good conversations are a fine place to begin.</h2><p>For academic, professional or community enquiries, write to me directly.</p><a class="button button-primary" href="mailto:${escapeHtml(profile.email)}?subject=Hello%20${encodeURIComponent(profile.name)}">Compose an email <span aria-hidden="true">↗</span></a></aside></div></section>`;
  }

  function renderPage() {
    const renderers = { home: renderHome, about: renderAbout, presence: renderPresence, experience: renderExperience, activities: renderActivities, sports: renderSports, contact: renderContact };
    document.getElementById("page-content").innerHTML = renderers[page]();
    document.title = `${pageInfo[page].eyebrow} | ${profile.name}`;
  }

  function setupMotion() {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      document.querySelectorAll("[data-reveal]").forEach((element) => element.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.14 });
      document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    }

    const typed = document.querySelector(".typing-text");
    if (typed && !reducedMotion) {
      const phrases = profile.typingPhrases?.length ? profile.typingPhrases : [profile.tagline];
      let phraseIndex = 0;
      const typePhrase = (position = 0, deleting = false) => {
        const phrase = phrases[phraseIndex];
        typed.textContent = phrase.slice(0, deleting ? position - 1 : position + 1);
        const nextPosition = deleting ? position - 1 : position + 1;
        if (!deleting && nextPosition >= phrase.length) {
          window.setTimeout(() => typePhrase(phrase.length, true), 1300);
        } else if (deleting && nextPosition <= 0) {
          phraseIndex = (phraseIndex + 1) % phrases.length;
          window.setTimeout(() => typePhrase(0), 250);
        } else {
          window.setTimeout(() => typePhrase(nextPosition, deleting), deleting ? 24 : 48);
        }
      };
      typed.textContent = "";
      window.setTimeout(() => typePhrase(), 420);
    }

    document.querySelectorAll("[data-count]").forEach((counter) => {
      const target = Number(counter.dataset.count);
      if (reducedMotion) {
        counter.textContent = String(target);
        return;
      }
      const started = performance.now();
      const duration = 950;
      const animate = (now) => {
        const progress = Math.min((now - started) / duration, 1);
        counter.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    });
  }

  function setupTransitions() {
    const overlay = document.querySelector(".page-transition");
    document.addEventListener("click", (event) => {
      const link = event.target.closest("a[href]");
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
      const destination = new URL(link.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname || destination.hash) return;
      event.preventDefault();
      overlay.classList.add("is-active");
      window.setTimeout(() => { window.location.href = destination.href; }, 180);
    });
  }

  function setupLoader() {
    const initials = getInitials(profile.name);
    document.querySelectorAll(".loader-initials").forEach((element) => { element.textContent = initials; });
    const loader = document.querySelector(".site-loader");
    if (sessionStorage.getItem("profile-intro-seen")) {
      loader.remove();
      return;
    }
    sessionStorage.setItem("profile-intro-seen", "true");
    window.setTimeout(() => loader.classList.add("is-hidden"), 650);
    window.setTimeout(() => loader.remove(), 1150);
  }

  renderNavigation();
  renderFooter();
  renderPage();
  setupLoader();
  setupMotion();
  setupTransitions();
})();