/*
 * Renders the reusable project card (projects.html) and the shared
 * project details template (project.html) from PROJECTS (projects-data.js).
 */
(function () {
    const BACK_URL = 'projects.html#projects-grid';

    const esc = (value) => String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

    const detailUrl = (project) => `project.html?id=${encodeURIComponent(project.id)}`;

    /* ---------- shared pieces ---------- */

    function placeholder(project) {
        return `<div class="image-placeholder" role="img" aria-label="${esc(project.title)} preview coming soon">
                    <i class="fa-solid ${esc(project.icon || 'fa-image')}"></i>
                    <span>Preview coming soon</span>
                </div>`;
    }

    /* An image; "contain" projects show the whole picture over a blurred copy of itself */
    function picture(src, alt, project, lazy) {
        const loading = lazy ? ' loading="lazy"' : '';
        if (project.imageFit === 'contain') {
            return `<img class="img-backdrop" src="${esc(src)}" alt="" aria-hidden="true"${loading}>`
                 + `<img class="img-contain" src="${esc(src)}" alt="${esc(alt)}"${loading}>`;
        }
        return `<img src="${esc(src)}" alt="${esc(alt)}"${loading}>`;
    }

    /* ---------- project card ---------- */

    function projectCard(project) {
        const image = project.image
            ? picture(project.image, project.imageAlt || project.title, project, true)
            : placeholder(project);
        const status = project.status
            ? `<span class="tag-status">${esc(project.status)}</span>`
            : '';
        const tags = status + project.tags.map((tag) => `<span>${esc(tag)}</span>`).join('');

        return `<a class="project-card" href="${detailUrl(project)}" aria-label="View project: ${esc(project.title)}">
            <div class="project-image${project.imageFit === 'contain' ? ' is-contain' : ''}">${image}</div>
            <div class="project-info">
                <p class="project-meta">${esc(project.category)}</p>
                <h3 title="${esc(project.title)}">${esc(project.title)}</h3>
                <p class="project-summary">${esc(project.summary)}</p>
                <div class="project-tags">${tags}</div>
                <div class="project-footer">
                    <span class="project-cta">View Project</span>
                    <span class="project-arrow" aria-hidden="true"><i class="fas fa-arrow-right"></i></span>
                </div>
            </div>
        </a>`;
    }

    /* ---------- project details ---------- */

    function list(items) {
        return `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;
    }

    function extraSection(title, items) {
        if (!items || !items.length) return '';
        return `<section class="project-extra"><h2>${title}</h2>${list(items)}</section>`;
    }

    function chipSection(title, items) {
        if (!items || !items.length) return '';
        return `<section class="project-extra"><h2>${esc(title)}</h2>
            <div class="tech-tags">${items.map((item) => `<span>${esc(item)}</span>`).join('')}</div></section>`;
    }

    function projectDetails(project) {
        const facts = [['Type', project.type], ['Status', project.status]]
            .filter(([, value]) => value)
            .map(([label, value]) => `<div><dt>${label}</dt><dd>${esc(value)}</dd></div>`)
            .join('');

        const mainImage = project.image
            ? picture(project.image, project.imageAlt || project.title, project, false)
            : placeholder(project);

        const columns = [];
        if (project.overview && project.overview.length) {
            columns.push(`<div class="project-description">
                <h2>About The Project</h2>
                ${project.overview.map((p) => `<p>${esc(p)}</p>`).join('')}
            </div>`);
        }
        if (project.tech && project.tech.length) {
            columns.push(`<div class="project-tech">
                <h2>${esc(project.techTitle || 'Technologies')}</h2>
                <div class="tech-tags">${project.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
            </div>`);
        }
        const content = columns.length
            ? `<section class="project-content${columns.length === 1 ? ' is-single' : ''}">${columns.join('')}</section>`
            : '';

        const gallery = project.gallery && project.gallery.length
            ? `<section class="project-gallery">
                <div class="gallery-heading">
                    <span>PROJECT PREVIEW</span>
                    <h2>${esc(project.galleryTitle || 'Project Screens')}</h2>
                </div>
                <div class="gallery-grid${project.gallery.length === 1 ? ' is-single' : ''}">
                    ${project.gallery.map((img, i) => `<div class="gallery-item${i === 0 ? ' large' : ''}${project.imageFit === 'contain' ? ' is-contain' : ''}">
                        ${picture(img.src, img.alt, project, true)}
                    </div>`).join('')}
                </div>
            </section>`
            : '';

        const links = `<section class="project-links">
            ${(project.links || []).map((link) => `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer"
                class="project-link ${link.type === 'github' ? 'github-link' : 'live-link'}">
                <i class="${esc(link.icon)}"></i> ${esc(link.label)}</a>`).join('')}
            <a href="${BACK_URL}" class="project-link github-link">
                <i class="fas fa-arrow-left"></i> Back to Projects</a>
        </section>`;

        return `<a href="${BACK_URL}" class="back-projects"><i class="fas fa-arrow-left"></i> Back to Projects</a>

            <div class="project-heading">
                <span class="project-category">${esc(project.category)}</span>
                <h1>${esc(project.title)}</h1>
                ${project.subtitle ? `<p>${esc(project.subtitle)}</p>` : ''}
                ${facts ? `<dl class="project-facts">${facts}</dl>` : ''}
            </div>

            <figure class="project-main-image${project.imageFit === 'contain' ? ' is-contain' : ''}">${mainImage}</figure>

            ${content}
            ${extraSection('Goals', project.goals)}
            ${chipSection(project.featuresTitle || 'Key Features', project.features)}
            ${extraSection('My Role &amp; Contributions', project.role)}
            ${extraSection('Challenges &amp; Solutions', project.challenges)}
            ${gallery}
            ${links}`;
    }

    function notFound() {
        return `<a href="${BACK_URL}" class="back-projects"><i class="fas fa-arrow-left"></i> Back to Projects</a>
            <div class="project-not-found">
                <h1>Project not found</h1>
                <p>This project doesn't exist or the link is incorrect.</p>
                <a href="${BACK_URL}" class="project-link live-link">View all projects</a>
            </div>`;
    }

    /* ---------- page wiring ---------- */

    const grid = document.getElementById('projects-grid');
    if (grid) {
        grid.innerHTML = PROJECTS.map(projectCard).join('');
    }

    const details = document.getElementById('project-details');
    if (details) {
        const id = new URLSearchParams(window.location.search).get('id');
        const project = PROJECTS.find((p) => p.id === id);
        details.innerHTML = project ? projectDetails(project) : notFound();
        document.title = project ? `${project.title} | Lama Portfolio` : 'Project not found | Lama Portfolio';
    }
})();
