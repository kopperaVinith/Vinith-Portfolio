(() => {
  const STORAGE_KEY_OVERRIDES = "portfolio_user_overrides_v1";
  const STORAGE_KEY_THEME = "portfolio_theme_v1";
  const STORAGE_KEY_PHOTO = "portfolio_profile_photo_v1";

  const ICONS = {
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    server: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>`,
    sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.5l-1.9-5.9L4 10.7l6.1-1.9L12 3z"/></svg>`,
    sun: `<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>`,
    moon: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>`,
    mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    mapPin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    chevron: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>`,
    arrowUpRight: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>`
  };

  function getConfig() {
    const base = structuredClone(window.PORTFOLIO_CONFIG);
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_OVERRIDES) || "{}");
      if (saved.name) base.name = saved.name;
      if (saved.initials) base.initials = saved.initials;
      if (saved.location) base.location = saved.location;
      if (saved.email) base.email = saved.email;
      if (saved.phone) base.phone = saved.phone;
      if (saved.availability) base.availability = saved.availability;
      if (saved.tagline) base.tagline = saved.tagline;
      if (typeof saved.github === "string") base.social.github = saved.github;
      if (typeof saved.linkedin === "string") base.social.linkedin = saved.linkedin;
    } catch (_) {}
    return base;
  }

  let cfg = getConfig();
  let activeProjectCategory = "All";
  let activeJourneyTab = cfg.experience && cfg.experience.length ? "experience" : "education";
  let roleTimer = null;

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str = "") {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  let toastTimer = null;
  function showToast(message) {
    const el = $("toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2900);
  }

  async function copyText(text, label = "Copied to clipboard") {
    try {
      await navigator.clipboard.writeText(text);
      showToast(label);
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label);
    }
  }

  // ---- Subtle Connected-Node Background Canvas ----
  function initParticleCanvas() {
    const canvas = $("bgCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const count = Math.min(48, Math.floor((w * h) / 28000));
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.8 + 1
    }));

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const dotColor = isDark ? "rgba(129, 140, 248, 0.55)" : "rgba(79, 70, 229, 0.32)";
      const lineBase = isDark ? "129, 140, 248" : "79, 70, 229";

      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.hypot(dx, dy);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - d / 135) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(frame);
    }
    frame();
  }

  // ---- Magnetic Hover + Ripple Click Effects ----
  function initButtonEffects() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".btn, .filter-btn");
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });

    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.2;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });
  }

  // ---- Mouse-tracked Spotlight Glow on Cards ----
  function bindSpotlights() {
    document.querySelectorAll(".spotlight").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // ---- Profile Portrait (Syncs Hero + About Me sections) ----
  function initProfilePhoto() {
    const imgs = [$("profileImg"), $("aboutProfileImg")].filter(Boolean);
    const fallbacks = [$("profileFallback"), $("aboutProfileFallback")].filter(Boolean);
    const btn = $("uploadPhotoBtn");
    const input = $("photoInput");

    const showFallback = () => {
      imgs.forEach((im) => { im.style.display = "none"; });
      fallbacks.forEach((fb) => { fb.style.display = "flex"; });
    };
    const showImg = () => {
      imgs.forEach((im) => { im.style.display = "block"; });
      fallbacks.forEach((fb) => { fb.style.display = "none"; });
    };

    try {
      const saved = localStorage.getItem(STORAGE_KEY_PHOTO);
      if (saved) {
        imgs.forEach((im) => { im.src = saved; });
        showImg();
      }
    } catch (_) {}

    const primary = imgs[0];
    if (primary) {
      primary.addEventListener("load", showImg);
      primary.addEventListener("error", showFallback);
    }

    btn.addEventListener("click", () => input.click());
    input.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        imgs.forEach((im) => { im.src = dataUrl; });
        showImg();
        try {
          localStorage.setItem(STORAGE_KEY_PHOTO, dataUrl);
        } catch (_) {}
        showToast("Portrait updated in Hero & About Me (saved locally)!");
      };
      reader.readAsDataURL(file);
    });
  }

  // ---- Theme ----
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    $("themeIcon").innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
    try { localStorage.setItem(STORAGE_KEY_THEME, theme); } catch (_) {}
  }

  function initTheme() {
    let saved = "dark";
    try { saved = localStorage.getItem(STORAGE_KEY_THEME) || "dark"; } catch (_) {}
    applyTheme(saved);
    $("themeToggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  // ---- Role Typewriter ----
  function startRoleLoop(roles) {
    const el = $("roleTyped");
    if (!el || !roles?.length) return;
    clearTimeout(roleTimer);
    let rIdx = 0, cIdx = 0, deleting = false;
    const tick = () => {
      const word = roles[rIdx];
      if (!deleting) {
        cIdx++;
        el.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) {
          deleting = true;
          roleTimer = setTimeout(tick, 1750);
          return;
        }
        roleTimer = setTimeout(tick, 62);
      } else {
        cIdx--;
        el.textContent = word.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          roleTimer = setTimeout(tick, 280);
          return;
        }
        roleTimer = setTimeout(tick, 34);
      }
    };
    tick();
  }

  // ---- Renderers ----
  function renderIdentity() {
    document.title = `${cfg.name} — ${cfg.roles?.[0] || "Developer Portfolio"}`;
    $("brandInitials").textContent = cfg.initials;
    $("fallbackMonogram").textContent = cfg.initials;
    $("brandName").textContent = cfg.name;
    $("heroAvailability").textContent = cfg.availability;
    $("heroGreeting").textContent = cfg.greeting;
    $("heroName").textContent = cfg.name;
    $("heroTagline").textContent = cfg.tagline;
    $("footerCopy").textContent = `© ${new Date().getFullYear()} ${cfg.name}. All rights reserved.`;

    const pills = [];
    if (cfg.social.github) {
      pills.push(`<a class="social-pill" href="${escapeHtml(cfg.social.github)}" target="_blank" rel="noopener noreferrer">GitHub ${ICONS.arrowUpRight}</a>`);
    }
    if (cfg.social.linkedin) {
      pills.push(`<a class="social-pill" href="${escapeHtml(cfg.social.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ${ICONS.arrowUpRight}</a>`);
    }
    pills.push(`<button type="button" class="social-pill" id="copyEmailPill">${escapeHtml(cfg.email)}</button>`);
    $("heroSocialRow").innerHTML = pills.join("");
    $("copyEmailPill")?.addEventListener("click", () => copyText(cfg.email, "Email copied!"));

    $("statsStrip").innerHTML = cfg.stats
      .map((s) => `<div class="stat-card spotlight"><div class="stat-value">${escapeHtml(s.value)}</div><div class="stat-label">${escapeHtml(s.label)}</div></div>`)
      .join("");
  }

  function renderAbout() {
    $("aboutHeadline").textContent = cfg.about.headline;
    $("aboutParagraphs").innerHTML = cfg.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    $("quickFactsList").innerHTML = cfg.about.quickFacts
      .map((f) => `<div class="fact-row"><span class="fact-label">${escapeHtml(f.label)}</span><span class="fact-value">${escapeHtml(f.value)}</span></div>`)
      .join("");
    $("servicesGrid").innerHTML = cfg.services
      .map((s) => `<div class="pillar-card spotlight"><div class="pillar-icon">${ICONS[s.icon] || ICONS.layers}</div><h3>${escapeHtml(s.title)}</h3><p>${escapeHtml(s.description)}</p></div>`)
      .join("");
  }

  function renderProjects() {
    const f = cfg.flagship;
    $("flagshipCard").innerHTML = `
      <div>
        <span class="badge">${escapeHtml(f.badge)}</span>
        <h3 class="flagship-title">${escapeHtml(f.title)}</h3>
        <p class="flagship-sub">${escapeHtml(f.subtitle)}</p>
        <div class="tags" style="margin-bottom:1.35rem;">${f.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
        <div style="display:flex; flex-wrap:wrap; gap:0.65rem;">
          ${f.repoUrl ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(f.repoUrl)}" target="_blank" rel="noopener noreferrer">Source Code ${ICONS.arrowUpRight}</a>` : `<button type="button" class="btn btn-primary btn-sm" data-project-id="courier-system">Inspect Case Study</button>`}
          ${cfg.social.github ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(cfg.social.github)}" target="_blank" rel="noopener noreferrer">GitHub Profile ${ICONS.arrowUpRight}</a>` : ""}
        </div>
      </div>
      <div class="flagship-features">
        ${f.highlights.map((h) => `<div class="mini-feature"><h4>${escapeHtml(h.title)}</h4><p>${escapeHtml(h.detail)}</p></div>`).join("")}
      </div>
    `;

    const categories = ["All", ...new Set(cfg.projects.map((p) => p.category))];
    $("projectFilters").innerHTML = categories
      .map((cat) => `<button type="button" class="filter-btn ${cat === activeProjectCategory ? "active" : ""}" data-cat="${escapeHtml(cat)}">${escapeHtml(cat)}</button>`)
      .join("");
    $("projectFilters").querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectCategory = btn.dataset.cat;
        renderProjects();
      });
    });

    const filtered = activeProjectCategory === "All"
      ? cfg.projects
      : cfg.projects.filter((p) => p.category === activeProjectCategory);

    $("projectsGrid").innerHTML = filtered
      .map((p) => `
      <article class="project-card spotlight">
        <div class="project-thumb thumb-${escapeHtml(p.accent || "indigo")}">
          ${p.image ? `<img class="project-thumb-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.title)}" onerror="this.remove();" />` : ""}
          <div class="thumb-overlay"></div>
          <div class="thumb-top">
            <span class="thumb-cat">${escapeHtml(p.category)}</span>
            <span style="font-family:var(--font-mono); font-size:0.74rem; opacity:0.95;">0${cfg.projects.indexOf(p) + 1}</span>
          </div>
          <div class="thumb-mock" aria-hidden="true">
            <div class="mock-line"></div>
            <div class="mock-line"></div>
          </div>
        </div>
        <div class="project-body">
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.summary)}</p>
          <div class="tags">${p.tags.slice(0, 4).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
          <div class="project-footer">
            <button type="button" class="btn btn-secondary btn-sm" data-project-id="${escapeHtml(p.id)}">View Details</button>
            ${p.repoUrl ? `<a class="btn btn-ghost btn-sm" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">Code ${ICONS.arrowUpRight}</a>` : `<span style="font-size:0.78rem; color:var(--text-soft);">${escapeHtml(p.category)}</span>`}
          </div>
        </div>
      </article>`)
      .join("");

    document.querySelectorAll("[data-project-id]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
    bindSpotlights();
  }

  function renderSkills() {
    $("skillsGrid").innerHTML = cfg.skills
      .map((group) => `
      <div class="skill-group spotlight">
        <h3><span>${escapeHtml(group.category)}</span><span class="badge">${group.items.length} skills</span></h3>
        ${group.items.map((item) => `
          <div class="skill-row">
            <div class="skill-meta"><span>${escapeHtml(item.name)}</span><span>${item.level}%</span></div>
            <div class="skill-track"><div class="skill-fill" data-level="${item.level}"></div></div>
          </div>`).join("")}
      </div>`).join("");
  }

  function animateSkillBars() {
    document.querySelectorAll(".skill-fill").forEach((bar) => {
      if (bar.getBoundingClientRect().top < window.innerHeight + 80) {
        bar.style.width = `${bar.dataset.level}%`;
      }
    });
  }

  function renderJourney() {
    const timeline = $("journeyTimeline");
    if (activeJourneyTab === "experience") {
      timeline.innerHTML = cfg.experience.map((e) => `
        <div class="timeline-item spotlight">
          <div class="timeline-head"><h3>${escapeHtml(e.role)}</h3><span class="timeline-period">${escapeHtml(e.period)}</span></div>
          <div class="timeline-org">${escapeHtml(e.company)} • ${escapeHtml(e.location)}</div>
          <ul class="timeline-bullets">${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
          <div class="tags">${e.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}</div>
        </div>`).join("");
    } else {
      timeline.innerHTML = cfg.education.map((ed) => `
        <div class="timeline-item spotlight">
          <div class="timeline-head"><h3>${escapeHtml(ed.degree)}</h3><span class="timeline-period">${escapeHtml(ed.period)}</span></div>
          <div class="timeline-org">${escapeHtml(ed.institution)} • ${escapeHtml(ed.location)}</div>
          <p style="margin:0 0 0.45rem; font-weight:600; font-size:0.9rem; color:var(--accent-text);">${escapeHtml(ed.score)}</p>
          <p style="margin:0; font-size:0.92rem; color:var(--text-muted);">${escapeHtml(ed.note)}</p>
        </div>`).join("");
    }
    bindSpotlights();
  }

  function renderSocialProofAndFaq() {
    $("testimonialsGrid").innerHTML = cfg.testimonials.map((t) => `
      <blockquote class="quote-card spotlight" style="margin:0;">
        <p class="quote-text">${escapeHtml(t.quote)}</p>
        <div class="quote-author"><strong>${escapeHtml(t.author)}</strong><span>${escapeHtml(t.role)}</span></div>
      </blockquote>`).join("");

    $("faqList").innerHTML = cfg.faqs.map((f, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button type="button" class="faq-q" aria-expanded="${i === 0 ? "true" : "false"}"><span>${escapeHtml(f.question)}</span>${ICONS.chevron}</button>
        <div class="faq-a" style="${i === 0 ? "max-height:240px;" : ""}"><p>${escapeHtml(f.answer)}</p></div>
      </div>`).join("");

    $("faqList").querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        $("faqList").querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-a").style.maxHeight = "0px";
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = `${panel.scrollHeight + 24}px`;
        }
      });
    });
  }

  function renderContact() {
    $("contactInfoCard").innerHTML = `
      <h3 style="margin:0 0 0.45rem; font-size:1.15rem;">Direct Contact</h3>
      <p style="margin:0 0 1rem; font-size:0.9rem; color:var(--text-muted);">Prefer a quick call or email? I usually respond within a day.</p>
      <div class="contact-item">
        <div class="contact-item-left"><div class="contact-icon">${ICONS.mail}</div><div><small>Email</small><strong>${escapeHtml(cfg.email)}</strong></div></div>
        <button type="button" class="btn btn-secondary btn-sm" id="copyEmailContact">Copy</button>
      </div>
      <div class="contact-item">
        <div class="contact-item-left"><div class="contact-icon">${ICONS.phone}</div><div><small>Phone</small><strong>${escapeHtml(cfg.phone)}</strong></div></div>
      </div>
      <div class="contact-item">
        <div class="contact-item-left"><div class="contact-icon">${ICONS.mapPin}</div><div><small>Location</small><strong>${escapeHtml(cfg.location)}</strong></div></div>
      </div>`;
    $("copyEmailContact").addEventListener("click", () => copyText(cfg.email, "Email copied!"));
  }

  function openProjectModal(id) {
    const p = cfg.projects.find((x) => x.id === id);
    if (!p) return;
    $("pmCategory").textContent = p.category;
    $("pmTitle").textContent = p.title;
    $("pmSummary").textContent = p.summary;
    $("pmTags").innerHTML = p.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");
    $("pmProblem").textContent = p.problem;
    $("pmSolution").textContent = p.solution;
    $("pmHighlights").innerHTML = p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("");
    const links = [];
    if (p.liveUrl) links.push(`<a class="btn btn-primary btn-sm" href="${escapeHtml(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo ${ICONS.arrowUpRight}</a>`);
    if (p.repoUrl) links.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(p.repoUrl)}" target="_blank" rel="noopener noreferrer">View Source ${ICONS.arrowUpRight}</a>`);
    if (!links.length) links.push(`<span style="font-size:0.84rem; color:var(--text-soft);">Add liveUrl/repoUrl in config.js to display link buttons here.</span>`);
    $("pmLinks").innerHTML = links.join("");
    $("projectModal").classList.add("open");
  }

  function openResumeModal() {
    $("resumeBody").innerHTML = `
      <div style="border-bottom:1px solid var(--border); padding-bottom:1rem; margin-bottom:1rem;">
        <h3 style="margin:0; font-size:1.5rem;">${escapeHtml(cfg.name)}</h3>
        <p style="margin:0.2rem 0 0.4rem; color:var(--accent-text); font-weight:600;">${escapeHtml(cfg.roles[0])}</p>
        <p style="margin:0; font-size:0.86rem; color:var(--text-muted);">${escapeHtml(cfg.location)} • ${escapeHtml(cfg.email)} • ${escapeHtml(cfg.phone)}</p>
      </div>
      <div class="modal-section"><h4>Summary</h4><p>${escapeHtml(cfg.tagline)}</p></div>
      <div class="modal-section"><h4>Experience</h4>${cfg.experience.map((e) => `<div style="margin-top:0.65rem;"><strong>${escapeHtml(e.role)} — ${escapeHtml(e.company)}</strong><div style="font-size:0.8rem; color:var(--text-soft);">${escapeHtml(e.period)} • ${escapeHtml(e.location)}</div><ul style="margin-top:0.3rem;">${e.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul></div>`).join("")}</div>
      <div class="modal-section"><h4>Education</h4>${cfg.education.map((ed) => `<div style="margin-top:0.55rem;"><strong>${escapeHtml(ed.degree)}</strong><div style="font-size:0.82rem; color:var(--text-muted);">${escapeHtml(ed.institution)} • ${escapeHtml(ed.period)} • ${escapeHtml(ed.score)}</div></div>`).join("")}</div>
      <div class="modal-section"><h4>Core Skills</h4><p>${cfg.skills.flatMap((g) => g.items.map((i) => i.name)).map(escapeHtml).join(" • ")}</p></div>`;
    $("resumeModal").classList.add("open");
  }

  function openCustomizer() {
    $("czName").value = cfg.name;
    $("czInitials").value = cfg.initials;
    $("czLocation").value = cfg.location;
    $("czEmail").value = cfg.email;
    $("czPhone").value = cfg.phone;
    $("czAvailability").value = cfg.availability;
    $("czTagline").value = cfg.tagline;
    $("czGithub").value = cfg.social.github || "";
    $("czLinkedin").value = cfg.social.linkedin || "";
    $("customizerDrawer").classList.add("open");
  }

  function renderAll() {
    renderIdentity();
    renderAbout();
    renderProjects();
    renderSkills();
    renderJourney();
    renderSocialProofAndFaq();
    renderContact();
    animateSkillBars();
    bindSpotlights();
    startRoleLoop(cfg.roles);
  }

  function initScroll() {
    const progress = $("scrollProgress");
    const sections = [...document.querySelectorAll("main section[id]")];
    const navLinks = [...document.querySelectorAll(".nav-link")];

    const revealObserver = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add("visible"); }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${docHeight > 0 ? (scrollTop / docHeight) * 100 : 0}%`;
      let current = "";
      for (const sec of sections) if (scrollTop >= sec.offsetTop - 130) current = sec.id;
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
      animateSkillBars();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initEvents() {
    $("mobileMenuBtn").addEventListener("click", () => {
      const open = $("navLinks").classList.toggle("open");
      $("mobileMenuBtn").setAttribute("aria-expanded", String(open));
    });
    $("navLinks").querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
      $("navLinks").classList.remove("open");
      $("mobileMenuBtn").setAttribute("aria-expanded", "false");
    }));
    document.querySelectorAll("[data-journey]").forEach((btn) => btn.addEventListener("click", () => {
      document.querySelectorAll("[data-journey]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeJourneyTab = btn.dataset.journey;
      renderJourney();
    }));
    $("openResumeBtn").addEventListener("click", openResumeModal);
    $("closeResumeModal").addEventListener("click", () => $("resumeModal").classList.remove("open"));
    $("printResumeBtn").addEventListener("click", () => window.print());
    $("closeProjectModal").addEventListener("click", () => $("projectModal").classList.remove("open"));
    [$("projectModal"), $("resumeModal")].forEach((ov) => ov.addEventListener("click", (e) => { if (e.target === ov) ov.classList.remove("open"); }));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") [$("projectModal"), $("resumeModal")].forEach((m) => m.classList.remove("open"));
    });
    $("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("cName").value.trim(), email = $("cEmail").value.trim(), message = $("cMessage").value.trim();
      if (!name || !email || !email.includes("@") || !message) return showToast("Please enter your name, a valid email, and a message.");
      e.target.reset();
      showToast(`Thanks, ${name}! Your message was validated.`);
    });
  }

  // ---- Preloader, Circular Scroll-Top & Desktop 3D Card Tilt ----
  function initPreloader() {
    const loader = $("preloader");
    if (!loader) return;
    setTimeout(() => loader.classList.add("done"), 520);
  }

  function initScrollTopFab() {
    const btn = $("scrollTopBtn");
    const circle = $("scrollRingCircle");
    if (!btn || !circle) return;
    const circumference = 2 * Math.PI * 22;
    circle.style.strokeDasharray = `${circumference}`;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      circle.style.strokeDashoffset = `${circumference * (1 - pct)}`;
      btn.classList.toggle("show", scrollTop > 280);
    };
    window.addEventListener("scroll", update, { passive: true });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    update();
  }

  function initCardTilt() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.querySelectorAll(".project-card, .pillar-card, .portrait-ring").forEach((card) => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-py * 5.5).toFixed(2)}deg) rotateY(${(px * 5.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  // ---- Custom Trailing Cursor Ball ----
  function initCursorBall() {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const ball = $("cursorBall");
    const dot = $("cursorDot");
    if (!ball || !dot) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ballX = mouseX;
    let ballY = mouseY;
    let visible = false;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
      if (!visible) {
        visible = true;
        ball.classList.add("visible");
        dot.classList.add("visible");
      }
      const hovering = e.target.closest("a, button, input, textarea, .project-card, .pillar-card, .faq-q, .stat-card, .portrait-ring");
      ball.classList.toggle("hover", Boolean(hovering));
    }, { passive: true });

    document.addEventListener("mousedown", () => ball.classList.add("click"));
    document.addEventListener("mouseup", () => ball.classList.remove("click"));
    document.addEventListener("mouseleave", () => {
      visible = false;
      ball.classList.remove("visible");
      dot.classList.remove("visible");
    });

    const tick = () => {
      ballX += (mouseX - ballX) * 0.16;
      ballY += (mouseY - ballY) * 0.16;
      ball.style.left = `${ballX}px`;
      ball.style.top = `${ballY}px`;
      requestAnimationFrame(tick);
    };
    tick();
  }

  initTheme();
  initParticleCanvas();
  renderAll();
  initProfilePhoto();
  initButtonEffects();
  initEvents();
  initScroll();
  initScrollTopFab();
  initCardTilt();
  initCursorBall();
  initPreloader();
})();
