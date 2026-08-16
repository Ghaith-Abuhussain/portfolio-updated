(function () {
  const data = window.portfolioData;
  const page = document.body.dataset.page;

  const navItems = [
    ["index.html", "About", "about"],
    ["experience.html", "Experience", "experience"],
    ["education.html", "Education", "education"],
    ["projects.html", "Projects", "projects"],
    ["resume.html", "Resume", "resume"],
    ["contact.html", "Contact", "contact"]
  ];

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function link(url, label, className = "text-link") {
    if (!url) return "";
    return `<a class="${className}" href="${escapeHtml(url)}" target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
  }

  function tags(items) {
    return `<ul class="tag-list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function bullets(items) {
    return `<ul class="list">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function educationCard(item) {
    const universityUrl = item.links?.find((entry) => entry.label === "University Website")?.url;
    const schoolName = universityUrl
      ? `<a class="text-link" href="${escapeHtml(universityUrl)}" target="_blank" rel="noreferrer">${escapeHtml(item.school)}</a>`
      : escapeHtml(item.school);
    const links = item.links?.length
      ? `<div class="project-links">${item.links.map((entry) => link(entry.url, entry.label)).join("")}</div>`
      : "";
    return `
      <article class="education-card">
        <div class="education-logo">
          <img src="${escapeHtml(item.logo)}" alt="${escapeHtml(item.school)} logo">
        </div>
        <div class="education-body">
          <p class="meta">${escapeHtml(item.period)} · ${escapeHtml(item.location)}</p>
          <h3>${escapeHtml(item.degree)}</h3>
          <p><strong>${schoolName}</strong>${item.faculty ? ` · <span class="muted">${escapeHtml(item.faculty)}</span>` : ""}</p>
          <p class="muted">${escapeHtml(item.description)}</p>
          <p><strong>Grade:</strong> <span class="muted">${escapeHtml(item.grade)}</span></p>
          <p><strong>Thesis / Major Project:</strong> <span class="muted">${escapeHtml(item.thesis)}</span></p>
          ${bullets(item.highlights)}
          ${links}
        </div>
      </article>`;
  }

  function renderShell() {
    document.querySelector(".site-header").innerHTML = `
      <nav class="nav" aria-label="Primary navigation">
        <a class="brand" href="index.html">
          <span class="brand-mark">${escapeHtml(data.person.initials)}</span>
          <span><strong>${escapeHtml(data.person.name)}</strong><span>${escapeHtml(data.person.title)}</span></span>
        </a>
        <div class="nav-links">
          ${navItems
            .map(([href, label, id]) => `<a href="${href}" ${id === page || (page === "project-detail" && id === "projects") ? 'aria-current="page"' : ""}>${label}</a>`)
            .join("")}
        </div>
      </nav>`;

    document.querySelector(".site-footer").innerHTML = `
      <strong>${escapeHtml(data.person.name)}</strong>
      <span> · ${escapeHtml(data.person.title)} · ${escapeHtml(data.person.location)}</span>`;
  }

  function projectCard(project) {
    const visualClass = project.visual === "photo" ? " photo" : "";
    const status = project.status ? `<span class="tag">${escapeHtml(project.status)}</span>` : "";
    const detailHref = `project-detail.html?id=${encodeURIComponent(project.slug)}`;
    return `
      <article class="card project-card" data-category="${escapeHtml(project.category)}">
        <div class="project-visual${visualClass}"><img src="${escapeHtml(project.image)}" alt=""></div>
        <div>
          <p class="meta">${escapeHtml(project.category)} · ${escapeHtml(project.period)}</p>
          <h3>${escapeHtml(project.title)}</h3>
          <p class="muted">${escapeHtml(project.summary)}</p>
          ${tags(project.technologies)}
        </div>
        <div class="project-links">
          <a class="text-link" href="${detailHref}">View Details</a>
          ${status}
          ${project.url ? link(project.url, "Open Link") : '<span class="tag">Internal / Private</span>'}
        </div>
      </article>`;
  }

  function hero() {
    return `
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">${escapeHtml(data.person.title)}</p>
          <h1>Building Android, embedded, and IoT software for real devices.</h1>
          <p class="lede">${escapeHtml(data.person.summary)}</p>
          <div class="actions">
            <a class="button primary" href="projects.html">View Projects</a>
            <a class="button secondary" href="${escapeHtml(data.combinedResume.path)}" download>Download Resume</a>
          </div>
          <div class="metric-strip">
            ${data.metrics.map((metric) => `<div class="metric"><strong>${escapeHtml(metric.value)}</strong><span>${escapeHtml(metric.label)}</span></div>`).join("")}
          </div>
        </div>
        <aside class="hero-panel">
          <div class="portrait-frame"><img src="${escapeHtml(data.person.portrait)}" alt="${escapeHtml(data.person.name)}"></div>
          <div class="hero-panel-body">
            <p class="availability">${escapeHtml(data.person.availability)}</p>
            <p>${escapeHtml(data.person.focus)}</p>
            <a class="button ghost" href="contact.html">Contact Me</a>
          </div>
        </aside>
      </section>`;
  }

  function renderAbout() {
    document.querySelector("main").innerHTML = `
      ${hero()}
      <section class="section">
        <div class="section-head">
          <h2>What I Bring</h2>
          <p>I combine mobile product work with embedded systems experience, so I can reason about APIs, UI state, device SDKs, firmware constraints, and hardware behavior in the same conversation.</p>
        </div>
        <div class="grid three">
          ${data.highlights.map((item) => `
            <article class="card feature-card" style="--accent: ${escapeHtml(item.color)}">
              <h3>${escapeHtml(item.title)}</h3>
              <p class="muted">${escapeHtml(item.text)}</p>
            </article>`).join("")}
        </div>
      </section>
      <section class="section">
        <div class="section-head">
          <h2>Recent Work</h2>
          <p>A short path into the projects that best show current work plus Android, POS, embedded, IoT, and machine learning range.</p>
        </div>
        <div class="project-grid">
          ${data.projects.slice(0, 3).map(projectCard).join("")}
        </div>
      </section>`;
  }

  function renderExperience() {
    document.querySelector("main").innerHTML = `
      <section class="section">
        <div class="section-head">
          <h1>Experience and Skills</h1>
          <p class="lede">A dual-track engineering profile across Android applications, POS hardware integrations, C/C++ embedded development, backend APIs, and teaching technical concepts.</p>
        </div>
      </section>
      <section class="section">
        <div class="section-head">
          <h2>Experience</h2>
          <p>Professional roles across mobile, embedded systems, backend APIs, and engineering education.</p>
        </div>
        <div class="timeline">
          ${data.experience.map((item) => `
            <article class="card timeline-item">
              <div>
                <p class="timeline-date">${escapeHtml(item.period)}</p>
                <p class="muted">${escapeHtml(item.location)}</p>
              </div>
              <div class="timeline-content">
                <p class="meta">${escapeHtml(item.company)}</p>
                <h3>${escapeHtml(item.role)}</h3>
                <p class="muted">${escapeHtml(item.summary)}</p>
                ${bullets(item.bullets)}
                ${link(item.url, "Company Website")}
              </div>
            </article>`).join("")}
        </div>
      </section>
      <section class="section">
        <div class="section-head">
          <h2>Skill Stack</h2>
          <p>Technology areas from both resumes, grouped for fast scanning by recruiters and technical leads.</p>
        </div>
        <div class="skill-board">
          ${data.skills.map((skill) => `
            <article class="skill-card">
              <img src="${escapeHtml(skill.image)}" alt="">
              <h3>${escapeHtml(skill.name)}</h3>
              <p class="muted">${escapeHtml(skill.group)}</p>
            </article>`).join("")}
        </div>
      </section>
      <section class="section">
        <div class="grid two">
          ${data.skillGroups.map((group) => `
            <article class="card">
              <h3>${escapeHtml(group.title)}</h3>
              ${tags(group.items)}
            </article>`).join("")}
        </div>
      </section>`;
  }

  function renderEducation() {
    document.querySelector("main").innerHTML = `
      <section class="section">
        <div class="section-head">
          <h1>Education</h1>
          <p class="lede">Graduate research, communication engineering, and project-heavy academic work connecting software, embedded systems, wireless networks, FPGA design, and signal processing.</p>
        </div>
      </section>
      <section class="section">
        <div class="section-head">
          <h2>Academic Background</h2>
          <p>Degrees, thesis work, research participation, and applied engineering projects.</p>
        </div>
        <div class="education-list">
          ${data.education.map(educationCard).join("")}
        </div>
      </section>
      <section class="section">
        <div class="grid two">
          <article class="card education-course-card">
            <h3>Core Coursework</h3>
            ${bullets(data.educationCourses)}
          </article>
          <article class="card education-course-card">
            <h3>Academic Focus</h3>
            ${bullets([
              "Fault-tolerant wireless networking for UAV swarms under node failures.",
              "Machine learning for speaker and Arabic isolated-word recognition.",
              "FPGA-based FFT implementation for radar speed-distance map analysis.",
              "Embedded systems, communication systems, and applied software design."
            ])}
          </article>
        </div>
      </section>`;
  }

  function renderProjects() {
    const categories = ["All", ...Array.from(new Set(data.projects.map((project) => project.category)))];
    document.querySelector("main").innerHTML = `
      <section class="section">
        <div class="section-head">
          <h1>Projects</h1>
          <p class="lede">Selected current, Android, POS, embedded, IoT, Flutter migration, and machine learning work. In-progress projects are clearly marked without implying public release.</p>
        </div>
      </section>
      <section class="section">
        <div class="project-toolbar" aria-label="Project filters">
          ${categories.map((category, index) => `<button class="filter-button ${index === 0 ? "active" : ""}" type="button" data-filter="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join("")}
        </div>
        <div class="project-grid">
          ${data.projects.map(projectCard).join("")}
        </div>
      </section>`;

    document.querySelectorAll(".filter-button").forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        document.querySelectorAll(".filter-button").forEach((item) => item.classList.toggle("active", item === button));
        document.querySelectorAll(".project-card").forEach((card) => {
          card.hidden = filter !== "All" && card.dataset.category !== filter;
        });
      });
    });
  }

  function detailBlock(title, content) {
    if (!content) return "";
    if (Array.isArray(content)) {
      return `
        <article class="card">
          <h3>${escapeHtml(title)}</h3>
          ${bullets(content)}
        </article>`;
    }
    return `
      <article class="card">
        <h3>${escapeHtml(title)}</h3>
        <p class="muted">${escapeHtml(content)}</p>
      </article>`;
  }

  function galleryItem(item) {
    const caption = item.caption ? `<p class="muted">${escapeHtml(item.caption)}</p>` : "";
    const isVideo = item.type === "video" || /\.mp4($|\?)/i.test(item.src);
    const visualClass = item.visual ? ` ${escapeHtml(item.visual)}` : "";
    if (isVideo) {
      return `
        <figure class="gallery-item video${visualClass}">
          <video controls preload="metadata" playsinline ${item.poster ? `poster="${escapeHtml(item.poster)}"` : ""}>
            <source src="${escapeHtml(item.src)}" type="video/mp4">
          </video>
          ${caption}
        </figure>`;
    }
    return `
      <figure class="gallery-item${visualClass}">
        <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || item.caption || "")}">
        ${caption}
      </figure>`;
  }

  function renderProjectDetail() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("id");
    const project = data.projects.find((item) => item.slug === slug);

    if (!project) {
      document.querySelector("main").innerHTML = `
        <section class="section">
          <div class="section-head">
            <h1>Project Not Found</h1>
            <p class="lede">The project link is missing or outdated.</p>
          </div>
          <div class="actions">
            <a class="button primary" href="projects.html">Back to Projects</a>
          </div>
        </section>`;
      return;
    }

    const detail = project.details || {};
    const heroClass = project.visual === "photo" ? " photo" : "";
    const gallery = project.gallery?.length ? project.gallery : [{ src: project.image, alt: project.title, visual: project.visual === "photo" ? "photo" : "logo" }];

    document.title = `${project.title} | Ghaith Abu Hussain`;
    document.querySelector("main").innerHTML = `
      <section class="project-detail-hero">
        <div class="project-detail-copy">
          <a class="text-link" href="projects.html">Back to Projects</a>
          <p class="eyebrow">${escapeHtml(project.category)} · ${escapeHtml(project.period)}</p>
          <h1>${escapeHtml(project.title)}</h1>
          <p class="lede">${escapeHtml(project.summary)}</p>
          <div class="project-links">
            ${project.status ? `<span class="tag">${escapeHtml(project.status)}</span>` : ""}
            ${project.url ? link(project.url, "Open Project") : '<span class="tag">Internal / Private</span>'}
          </div>
          ${tags(project.technologies)}
        </div>
        <div class="project-detail-visual${heroClass}">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}">
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Project Breakdown</h2>
          <p>${escapeHtml(detail.intro || "A closer look at the project scope, architecture, responsibilities, and technical decisions.")}</p>
        </div>
        <div class="grid two">
          ${detailBlock("Problem", detail.problem)}
          ${detailBlock("My Role", detail.role)}
          ${detailBlock("Architecture", detail.architecture)}
          ${detailBlock("Technical Work", detail.technical)}
          ${detailBlock("Challenges", detail.challenges)}
          ${detailBlock("Result / Status", detail.result || project.status)}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <h2>Visuals</h2>
          <p>Supporting images from the project, device work, UI, or technology stack.</p>
        </div>
        <div class="gallery-grid">
          ${gallery.map(galleryItem).join("")}
        </div>
      </section>`;
  }

  function renderResume() {
    document.querySelector("main").innerHTML = `
      <section class="section">
        <div class="section-head">
          <h1>Resume</h1>
          <p class="lede">A single combined resume that presents Android, POS systems, embedded software, IoT, backend APIs, and machine learning as one connected engineering profile.</p>
        </div>
      </section>
      <section class="section resume-layout">
        <aside class="resume-downloads">
          <a class="resume-doc" href="${escapeHtml(data.combinedResume.path)}" download>
            <p class="meta">PDF</p>
            <h3>${escapeHtml(data.combinedResume.title)}</h3>
            <p class="muted">${escapeHtml(data.combinedResume.detail)}</p>
          </a>
          <a class="button primary" href="#" onclick="window.print(); return false;">Print Web Resume</a>
        </aside>
        <article class="resume-sheet">
          <header class="resume-head">
            <div>
              <p class="eyebrow">${escapeHtml(data.person.title)}</p>
              <h2>${escapeHtml(data.person.name)}</h2>
            </div>
            <p class="muted">${escapeHtml(data.person.email)}<br>${escapeHtml(data.person.phone)}<br>${escapeHtml(data.person.location)}</p>
          </header>
          <section class="resume-section">
            <h3>Professional Summary</h3>
            <p class="muted">${escapeHtml(data.person.summary)}</p>
          </section>
          <section class="resume-section">
            <h3>Experience</h3>
            <div class="stack">
              ${data.experience.map((item) => `
                <article>
                  <p class="meta">${escapeHtml(item.role)} · ${escapeHtml(item.company)} · ${escapeHtml(item.period)}</p>
                  ${bullets(item.bullets.slice(0, 3))}
                </article>`).join("")}
            </div>
          </section>
          <section class="resume-section">
            <h3>Education</h3>
            <div class="stack">
              ${data.education.map((item) => `
                <article>
                  <p class="meta">${escapeHtml(item.degree)} · ${escapeHtml(item.school)} · ${escapeHtml(item.period)}</p>
                  <p class="muted">${escapeHtml(item.location)} · ${escapeHtml(item.grade)}</p>
                  <p><strong>Thesis / Major Project:</strong> <span class="muted">${escapeHtml(item.thesis)}</span></p>
                  ${bullets(item.highlights.slice(0, 2))}
                </article>`).join("")}
            </div>
          </section>
          <section class="resume-section">
            <h3>Selected Projects</h3>
            <div class="stack">
              ${data.projects.slice(0, 6).map((project) => `<p><strong>${escapeHtml(project.title)}</strong>${project.status ? ` <span class="muted">(${escapeHtml(project.status)})</span>` : ""}<br><span class="muted">${escapeHtml(project.resumeSummary || project.summary)}</span></p>`).join("")}
            </div>
          </section>
          <section class="resume-section">
            <h3>Technical Skills</h3>
            ${data.skillGroups.map((group) => `<p><strong>${escapeHtml(group.title)}:</strong> <span class="muted">${escapeHtml(group.items.join(", "))}</span></p>`).join("")}
          </section>
          <section class="resume-section">
            <h3>Achievements</h3>
            ${bullets(data.achievements)}
          </section>
          <section class="resume-section">
            <h3>Courses and Languages</h3>
            <div class="stack">
              <p><strong>Courses:</strong> <span class="muted">${escapeHtml(data.courses.map((course) => course.title).join(", "))}</span></p>
              <p><strong>Languages:</strong> <span class="muted">${escapeHtml(data.languages.map((item) => `${item.language} (${item.level})`).join(", "))}</span></p>
            </div>
          </section>
        </article>
      </section>`;
  }

  function renderContact() {
    document.querySelector("main").innerHTML = `
      <section class="section">
        <div class="section-head">
          <h1>Contact Me</h1>
          <p class="lede">Reach out for Android, embedded software, POS integrations, IoT systems, backend APIs, or technical collaboration.</p>
        </div>
      </section>
      <section class="section contact-layout">
        <article class="card dark">
          <p class="eyebrow">Available For</p>
          <h2>Mobile and device-heavy software work.</h2>
          <p>${escapeHtml(data.person.focus)}</p>
          <div class="actions">
            <a class="button ghost" href="mailto:${escapeHtml(data.person.email)}">Email</a>
            <a class="button ghost" href="${escapeHtml(data.person.github)}" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </article>
        <div class="contact-list">
          <a class="contact-row" href="mailto:${escapeHtml(data.person.email)}"><strong>Email</strong><span>${escapeHtml(data.person.email)}</span></a>
          <a class="contact-row" href="tel:${escapeHtml(data.person.phone)}"><strong>Phone</strong><span>${escapeHtml(data.person.phone)}</span></a>
          <a class="contact-row" href="${escapeHtml(data.person.linkedin)}" target="_blank" rel="noreferrer"><strong>LinkedIn</strong><span>${escapeHtml(data.person.linkedin)}</span></a>
          <a class="contact-row" href="${escapeHtml(data.person.github)}" target="_blank" rel="noreferrer"><strong>GitHub</strong><span>${escapeHtml(data.person.github)}</span></a>
          <a class="contact-row" href="${escapeHtml(data.person.facebook)}" target="_blank" rel="noreferrer"><strong>Facebook</strong><span>Profile</span></a>
          <div class="contact-row"><strong>Location</strong><span>${escapeHtml(data.person.location)}</span></div>
        </div>
      </section>
      <section class="section">
        <div class="grid two">
          <article class="card">
            <h3>Languages</h3>
            ${data.languages.map((item) => `<p><strong>${escapeHtml(item.language)}</strong> <span class="muted">${escapeHtml(item.level)}</span></p>`).join("")}
          </article>
          <article class="card">
            <h3>Courses</h3>
            <div class="stack">
              ${data.courses.map((course) => `<p><strong>${escapeHtml(course.title)}</strong><br><span class="muted">${escapeHtml(course.provider)}</span><br>${link(course.url, "Certificate Link")}</p>`).join("")}
            </div>
          </article>
        </div>
      </section>`;
  }

  const renderers = {
    about: renderAbout,
    experience: renderExperience,
    education: renderEducation,
    projects: renderProjects,
    "project-detail": renderProjectDetail,
    resume: renderResume,
    contact: renderContact
  };

  renderShell();
  renderers[page]?.();
})();
