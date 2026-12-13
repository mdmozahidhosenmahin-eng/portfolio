(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  /* ========================================================================
     Populate Profile, Hero & Interactive Code Card
     ======================================================================== */
  function renderProfile() {
    const { profile } = data;
    document.title = `${profile.name} — ${profile.role}`;
    $("#brand-name").textContent = profile.brand;
    $("#availability-text").textContent = profile.availability;
    $("#hero-subtitle").textContent = profile.subtitle;
    $("#hero-location-chip").textContent = profile.locationChip;
    $("#footer-name").textContent = profile.fullName || profile.name;
    $("#current-year").textContent = String(new Date().getFullYear());

    const titleEl = $("#hero-title");
    titleEl.textContent = "";
    titleEl.appendChild(document.createTextNode(profile.headlineLead + " "));
    const accentSpan = el("span", "text-gradient", profile.headlineAccent);
    titleEl.appendChild(accentSpan);

    const emailLink = $("#contact-email-link");
    emailLink.textContent = profile.email;
    emailLink.href = `mailto:${profile.email}`;

    // Hero socials
    const heroSocials = $("#hero-socials");
    const contactSocials = $("#contact-social-list");
    profile.socials.forEach((item) => {
      const chip = el("a", "social-chip");
      chip.href = item.url;
      chip.target = "_blank";
      chip.rel = "noopener noreferrer";
      chip.appendChild(el("span", "", item.label));
      chip.appendChild(el("span", "mono-muted", "↗"));
      heroSocials.appendChild(chip);

      const row = el("a", "contact-link-row");
      row.href = item.url;
      row.target = "_blank";
      row.rel = "noopener noreferrer";
      row.appendChild(el("span", "", item.label));
      row.appendChild(el("span", "mono-muted", `${item.handle} ↗`));
      contactSocials.appendChild(row);
    });
  }

  function renderCodeTab(tabKey) {
    const codeEl = $("#hero-code-display");
    if (!codeEl) return;
    const { profile } = data;

    const lines =
      tabKey === "stack"
        ? [
            [{ t: "{" }],
            [{ t: "  " }, { c: "tok-key", t: '"frontend"' }, { t: ": [" }, { c: "tok-str", t: '"TypeScript"' }, { t: ", " }, { c: "tok-str", t: '"React"' }, { t: ", " }, { c: "tok-str", t: '"Next.js"' }, { t: "]," }],
            [{ t: "  " }, { c: "tok-key", t: '"backend"' }, { t: ":  [" }, { c: "tok-str", t: '"Node.js"' }, { t: ", " }, { c: "tok-str", t: '"Python"' }, { t: ", " }, { c: "tok-str", t: '"REST"' }, { t: "]," }],
            [{ t: "  " }, { c: "tok-key", t: '"database"' }, { t: ": [" }, { c: "tok-str", t: '"PostgreSQL"' }, { t: ", " }, { c: "tok-str", t: '"Redis"' }, { t: "]," }],
            [{ t: "  " }, { c: "tok-key", t: '"devops"' }, { t: ":   [" }, { c: "tok-str", t: '"Docker"' }, { t: ", " }, { c: "tok-str", t: '"GitHub Actions"' }, { t: "]," }],
            [{ t: "  " }, { c: "tok-key", t: '"testing"' }, { t: ":  [" }, { c: "tok-str", t: '"Vitest"' }, { t: ", " }, { c: "tok-str", t: '"Playwright"' }, { t: "]" }],
            [{ t: "}" }]
          ]
        : [
            [{ c: "tok-comment", t: "// developer.config.ts" }],
            [{ c: "tok-kw", t: "export const " }, { c: "tok-key", t: "engineer" }, { t: ": " }, { c: "tok-type", t: "Profile" }, { t: " = {" }],
            [{ t: "  " }, { c: "tok-key", t: "name" }, { t: ": " }, { c: "tok-str", t: `"${profile.fullName || profile.name}"` }, { t: "," }],
            [{ t: "  " }, { c: "tok-key", t: "role" }, { t: ": " }, { c: "tok-str", t: `"${profile.role}"` }, { t: "," }],
            [{ t: "  " }, { c: "tok-key", t: "location" }, { t: ": " }, { c: "tok-str", t: `"${profile.location}"` }, { t: "," }],
            [{ t: "  " }, { c: "tok-key", t: "openToWork" }, { t: ": " }, { c: "tok-num", t: "true" }, { t: "," }],
            [{ t: "  " }, { c: "tok-key", t: "focus" }, { t: ": [" }, { c: "tok-str", t: '"Web Apps"' }, { t: ", " }, { c: "tok-str", t: '"APIs"' }, { t: ", " }, { c: "tok-str", t: '"DX"' }, { t: "]" }],
            [{ t: "};" }]
          ];

    codeEl.textContent = "";
    lines.forEach((segments, idx) => {
      segments.forEach((seg) => {
        if (seg.c) {
          codeEl.appendChild(el("span", seg.c, seg.t));
        } else {
          codeEl.appendChild(document.createTextNode(seg.t));
        }
      });
      if (idx < lines.length - 1) {
        codeEl.appendChild(document.createTextNode("\n"));
      }
    });
  }

  function initCodeTabs() {
    renderCodeTab("profile");
    $$(".code-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".code-tab").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderCodeTab(btn.dataset.tab);
      });
    });
  }

  /* ========================================================================
     About & Skills
     ======================================================================== */
  function renderAboutAndSkills() {
    const paragraphsContainer = $("#about-paragraphs");
    data.about.paragraphs.forEach((text) => {
      paragraphsContainer.appendChild(el("p", "", text));
    });

    const highlightsContainer = $("#about-highlights");
    data.about.highlights.forEach((stat) => {
      const box = el("div", "highlight-stat");
      box.appendChild(el("span", "highlight-value", stat.value));
      box.appendChild(el("span", "highlight-label", stat.label));
      highlightsContainer.appendChild(box);
    });

    const principlesList = $("#principles-list");
    data.about.principles.forEach((p) => {
      const li = el("li", "principle-item");
      li.appendChild(el("span", "principle-title", p.title));
      li.appendChild(el("span", "principle-desc", p.desc));
      principlesList.appendChild(li);
    });

    const skillsGrid = $("#skills-grid");
    data.skills.forEach((group) => {
      const card = el("div", "card skill-group");
      card.appendChild(el("h4", "skill-group-title", group.category));
      const pills = el("div", "skill-pills");
      group.items.forEach((skill) => {
        pills.appendChild(el("span", "skill-pill", skill));
      });
      card.appendChild(pills);
      skillsGrid.appendChild(card);
    });
  }

  /* ========================================================================
     Projects & Case Study Modal
     ======================================================================== */
  function renderProjects(filter = "all") {
    const grid = $("#projects-grid");
    grid.textContent = "";

    const items =
      filter === "all"
        ? data.projects
        : data.projects.filter((project) => project.category === filter);

    if (items.length === 0) {
      grid.appendChild(el("p", "projects-empty", "No projects in this category yet."));
      return;
    }

    items.forEach((project) => {
      const card = el("article", "card project-card");

      const preview = el("div", "project-preview");
      preview.dataset.theme = project.theme || "cyan";

      const topRow = el("div", "project-preview-top");
      topRow.appendChild(el("span", "project-badge", project.categoryLabel));
      topRow.appendChild(el("span", "project-year", project.year));
      preview.appendChild(topRow);
      preview.appendChild(el("div", "project-preview-metrics", project.metricSnippet));

      const body = el("div", "project-body");
      body.appendChild(el("h3", "project-title", project.title));
      body.appendChild(el("p", "project-summary", project.summary));

      const tagsRow = el("div", "project-tags");
      project.tags.forEach((t) => tagsRow.appendChild(el("span", "tag", t)));
      body.appendChild(tagsRow);

      const actions = el("div", "project-actions");
      const caseBtn = el("button", "btn btn-secondary btn-sm", "Read Case Study");
      caseBtn.type = "button";
      caseBtn.addEventListener("click", () => openProjectModal(project));
      actions.appendChild(caseBtn);

      const links = el("div", "project-links");
      if (project.liveUrl) {
        const live = el("a", "", "Live ↗");
        live.href = project.liveUrl;
        live.target = "_blank";
        live.rel = "noopener noreferrer";
        links.appendChild(live);
      }
      if (project.repoUrl) {
        const repo = el("a", "", "Code ↗");
        repo.href = project.repoUrl;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        links.appendChild(repo);
      }
      actions.appendChild(links);

      body.appendChild(actions);
      card.appendChild(preview);
      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  function initProjectFilters() {
    $$("#project-filters .filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#project-filters .filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(btn.dataset.filter);
      });
    });
  }

  let lastFocusedEl = null;

  function openModal(backdrop) {
    lastFocusedEl = document.activeElement;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = backdrop.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(backdrop) {
    backdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openProjectModal(project) {
    const backdrop = $("#project-modal");
    $("#modal-project-category").textContent = `${project.categoryLabel} · ${project.year}`;
    $("#modal-project-title").textContent = project.title;

    const body = $("#modal-project-body");
    body.textContent = "";

    const addSection = (title, contentNode) => {
      const wrap = el("div");
      wrap.appendChild(el("h4", "modal-section-title", title));
      wrap.appendChild(contentNode);
      body.appendChild(wrap);
    };

    addSection("Overview", el("p", "modal-text", project.summary));
    addSection("Challenge", el("p", "modal-text", project.caseStudy.challenge));
    addSection("Solution & Architecture", el("p", "modal-text", project.caseStudy.solution));

    const impactList = el("ul", "timeline-bullets");
    project.caseStudy.impact.forEach((point) => impactList.appendChild(el("li", "", point)));
    addSection("Key Results", impactList);

    const tags = el("div", "project-tags");
    project.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
    addSection("Tech Stack", tags);

    const footer = $("#modal-project-footer");
    footer.textContent = "";
    if (project.liveUrl) {
      const liveBtn = el("a", "btn btn-primary btn-sm", "Open Live Demo ↗");
      liveBtn.href = project.liveUrl;
      liveBtn.target = "_blank";
      liveBtn.rel = "noopener noreferrer";
      footer.appendChild(liveBtn);
    }
    if (project.repoUrl) {
      const repoBtn = el("a", "btn btn-secondary btn-sm", "View Source Code ↗");
      repoBtn.href = project.repoUrl;
      repoBtn.target = "_blank";
      repoBtn.rel = "noopener noreferrer";
      footer.appendChild(repoBtn);
    }

    openModal(backdrop);
  }

  /* ========================================================================
     Experience, Education & Printable Resume Modal
     ======================================================================== */
  function renderExperience() {
    const timeline = $("#experience-timeline");
    data.experience.forEach((item) => {
      const card = el("article", "card timeline-item");

      const top = el("div", "timeline-top");
      top.appendChild(el("h3", "timeline-role", item.role));
      top.appendChild(el("span", "timeline-period", item.period));
      card.appendChild(top);

      card.appendChild(el("p", "timeline-company", `${item.company} · ${item.location}`));

      const ul = el("ul", "timeline-bullets");
      item.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
      card.appendChild(ul);

      const tags = el("div", "project-tags");
      item.tags.forEach((t) => tags.appendChild(el("span", "tag", t)));
      card.appendChild(tags);

      timeline.appendChild(card);
    });

    const eduList = $("#education-list");
    const educationCard = eduList.closest(".card");
    if (data.education.length === 0) {
      educationCard.hidden = true;
    }
    data.education.forEach((edu) => {
      const item = el("div", "edu-item");
      item.appendChild(el("div", "edu-degree", edu.degree));
      item.appendChild(el("div", "edu-school", edu.school));
      item.appendChild(el("div", "edu-period", edu.period));
      eduList.appendChild(item);
    });

    const focusList = $("#focus-areas");
    data.focusAreas.forEach((area) => {
      focusList.appendChild(el("li", "tag", area));
    });
  }

  function renderResumeSheet() {
    const sheet = $("#resume-sheet");
    sheet.textContent = "";
    const { profile, experience, education, skills } = data;

    const header = el("div", "resume-header");
    header.appendChild(el("div", "resume-name", profile.fullName || profile.name));
    header.appendChild(el("div", "resume-role", profile.role));

    const meta = el("div", "resume-meta");
    meta.appendChild(el("span", "", profile.email));
    meta.appendChild(el("span", "", profile.location));
    profile.socials.forEach((s) => meta.appendChild(el("span", "", `${s.label}: ${s.handle}`)));
    header.appendChild(meta);
    sheet.appendChild(header);

    const summaryBlock = el("div", "resume-block");
    summaryBlock.appendChild(el("h4", "", "Summary"));
    summaryBlock.appendChild(el("p", "", profile.subtitle));
    sheet.appendChild(summaryBlock);

    const expBlock = el("div", "resume-block");
    expBlock.appendChild(el("h4", "", "Experience"));
    experience.forEach((job) => {
      const entry = el("div", "resume-entry");
      const top = el("div", "resume-entry-top");
      top.appendChild(el("span", "", `${job.role} — ${job.company}`));
      top.appendChild(el("span", "", job.period));
      entry.appendChild(top);
      entry.appendChild(el("div", "resume-entry-sub", job.location));
      const ul = el("ul");
      job.bullets.forEach((b) => ul.appendChild(el("li", "", b)));
      entry.appendChild(ul);
      expBlock.appendChild(entry);
    });
    sheet.appendChild(expBlock);

    const skillsBlock = el("div", "resume-block");
    skillsBlock.appendChild(el("h4", "", "Technical Skills"));
    skills.forEach((group) => {
      skillsBlock.appendChild(el("p", "", `${group.category}: ${group.items.join(", ")}`));
    });
    sheet.appendChild(skillsBlock);

    const eduBlock = el("div", "resume-block");
    eduBlock.appendChild(el("h4", "", "Education"));
    education.forEach((edu) => {
      const entry = el("div", "resume-entry");
      const top = el("div", "resume-entry-top");
      top.appendChild(el("span", "", edu.degree));
      top.appendChild(el("span", "", edu.period));
      entry.appendChild(top);
      entry.appendChild(el("div", "resume-entry-sub", edu.school));
      eduBlock.appendChild(entry);
    });
    sheet.appendChild(eduBlock);
  }

  /* ========================================================================
     Navigation, Scroll Spy, Modals, Clipboard & Contact Form
     ======================================================================== */
  function initNavigation() {
    const menuBtn = $("#mobile-menu-btn");
    const mobileNav = $("#mobile-nav");

    const setMenuOpen = (open) => {
      menuBtn.setAttribute("aria-expanded", String(open));
      mobileNav.hidden = !open;
    };

    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    $$(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    // Scroll spy
    const sections = ["hero", "about", "projects", "experience", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = $$(".desktop-nav .nav-link");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initModals() {
    const projectModal = $("#project-modal");
    const resumeModal = $("#resume-modal");

    $("#close-project-modal").addEventListener("click", () => closeModal(projectModal));
    $("#close-resume-modal").addEventListener("click", () => closeModal(resumeModal));

    [projectModal, resumeModal].forEach((backdrop) => {
      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) closeModal(backdrop);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      if (!projectModal.hidden) closeModal(projectModal);
      if (!resumeModal.hidden) closeModal(resumeModal);
    });

    const openResume = () => {
      $("#mobile-nav").hidden = true;
      $("#mobile-menu-btn").setAttribute("aria-expanded", "false");
      renderResumeSheet();
      openModal(resumeModal);
    };

    $("#open-resume-btn").addEventListener("click", openResume);
    $("#mobile-resume-btn").addEventListener("click", openResume);
    $("#section-resume-btn").addEventListener("click", openResume);
    $("#print-resume-btn").addEventListener("click", () => window.print());
  }

  function initContact() {
    const copyBtn = $("#copy-email-btn");
    copyBtn.addEventListener("click", async () => {
      const email = data.profile.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
        showToast(`Copied ${email} to clipboard`);
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 2000);
      } catch {
        showToast(`Email: ${email}`);
      }
    });

    const form = $("#contact-form");
    const errorEl = $("#form-error");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      errorEl.hidden = true;

      const name = $("#contact-name").value.trim();
      const email = $("#contact-email").value.trim();
      const subject = $("#contact-subject").value;
      const message = $("#contact-message").value.trim();

      if (!name || !email || !message) {
        errorEl.textContent = "Please fill in your name, email, and message.";
        errorEl.hidden = false;
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = "Please enter a valid email address.";
        errorEl.hidden = false;
        return;
      }

      const mailtoBody = `Hi ${data.profile.name},\n\n${message}\n\n— ${name} (${email})`;
      const mailtoHref = `mailto:${encodeURIComponent(data.profile.email)}?subject=${encodeURIComponent(
        `[Portfolio] ${subject} — ${name}`
      )}&body=${encodeURIComponent(mailtoBody)}`;

      showToast("Opening your email client with the message pre-filled...");
      window.location.href = mailtoHref;
      form.reset();
    });
  }

  /* ========================================================================
     Boot
     ======================================================================== */
  renderProfile();
  initCodeTabs();
  renderAboutAndSkills();
  renderProjects("all");
  initProjectFilters();
  renderExperience();
  initNavigation();
  initModals();
  initContact();
})();
