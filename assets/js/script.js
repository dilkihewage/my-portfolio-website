const skills = [
    { title: "Frontend development", number: "01", items: ["HTML5", "CSS3", "JavaScript", "React.js", "Next.js", "Responsive design"] },
    { title: "Backend development", number: "02", items: ["Node.js", "Express.js", "Java", "Spring Boot", "Python"] },
    { title: "Mobile development", number: "03", items: ["Kotlin", "Android development"] },
    { title: "Databases & tools", number: "04", items: ["MySQL", "MongoDB", "Git", "GitHub"] },
    { title: "UI/UX design", number: "05", items: ["Figma", "Wireframing", "Prototyping", "User-centered design", "Design systems"] },
    { title: "AI & research interests", number: "06", items: ["Machine learning", "Deep learning", "CNN", "Speech recognition", "Educational technology", "Research methodology"] }
];

const projects = [
    {
        id: "smart-learn", title: "Smart Learn", category: "research", featured: true, image: "academic.jpeg",
        description: "An adaptive web-based learning platform research project focused on neurodevelopmental learning disorders and accessible learning.",
        technologies: ["Adaptive learning", "Educational technology", "AI research"]
    },
    {
        id: "academic-scheduler", title: "Academic Scheduler", category: "web", featured: true, image: "academic.jpeg",
        description: "A web platform to manage academic timetables, lecturers, and student course schedules.",
        technologies: ["MERN Stack", "Node.js", "MongoDB"], github: "https://github.com/Dill1027/Academic-Scheduler"
    },
    {
        id: "supplier-management", title: "Supplier Management System", category: "web", featured: true, image: "supplier.jpeg",
        description: "A system to manage supplier data, inventory, and procurement workflows.",
        technologies: ["MERN Stack", "Bootstrap"], github: "https://github.com/dilkihewage/Supplier_Management_System"
    },
    {
        id: "care-doc", title: "CareDoc", category: "design", featured: true, image: "care doc.png",
        description: "A mobile healthcare app UI/UX concept for doctor appointments, consultations, and prescription management.",
        technologies: ["Figma", "Mobile UI/UX"],
        live: "https://www.figma.com/proto/namVhKEmN42g0AWWOzmQ6P/Untitled?node-id=1-2&p=f&t=fNZniONgwEJ9ZkH5-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A3",
        source: "https://www.figma.com/design/namVhKEmN42g0AWWOzmQ6P/Untitled?node-id=0-1&t=wbHZsqtvhcpbZMKQ-1"
    },
    {
        id: "dye-craft", title: "Dye Craft — Social & Learning Platform", category: "web", featured: true, image: "skill.jpeg",
        description: "A platform combining community features with creative dye-craft learning content.",
        technologies: ["React.js", "Spring Boot", "MongoDB", "Tailwind CSS"], github: "https://github.com/Dill1027/Dry_Craft"
    },
    {
        id: "portfolio", title: "Portfolio UI", category: "design", featured: true, image: "porfolio.png",
        description: "A portfolio website presenting projects, skills, and professional information.",
        technologies: ["HTML5", "CSS3", "JavaScript"], github: "https://github.com/dilkihewage/my-portfolio-website"
    },
    {
        id: "blogging-platform", title: "MERN Stack Blogging Platform", category: "web", image: "MERN.jpeg",
        description: "A blogging platform for sharing and discussing MERN Stack development topics.",
        technologies: ["MERN Stack"], github: "https://github.com/dilkihewage/Full-Stack-React-Website"
    },
    {
        id: "train-reservation", title: "Train Reservation System", category: "web", image: "Train Reservation System Project in C++ with Source Code.jpeg",
        description: "A C++ train reservation project demonstrating core programming and booking logic.",
        technologies: ["C++"], github: "https://github.com/dilkihewage/train-ticket-reservation-system"
    },
    {
        id: "campsite", title: "Campsite Booking Platform", category: "web", image: "DECKED _ Camping.jpeg",
        description: "A web-based campsite booking project with an exploration-focused interface.",
        technologies: ["MERN Stack", "Bootstrap"], github: "https://github.com/dilkihewage/Campsite-Management-System"
    },
    {
        id: "plant-app", title: "Plant Selling App", category: "mobile", image: "plant.jpeg",
        description: "A mobile-friendly plant shopping application concept.",
        technologies: ["Kotlin"], github: "https://github.com/dilkihewage/plant_selling_app"
    },
    {
        id: "todo-app", title: "To-Do App", category: "mobile", image: "todo.jpeg",
        description: "A task-list app with local storage and task tracking features.",
        technologies: ["Kotlin"], github: "https://github.com/dilkihewage/todo-app"
    },
    {
        id: "python-calculator", title: "Advanced Calculator", category: "web", image: "cal.jpeg",
        description: "A desktop application for performing calculations.",
        technologies: ["Python", "Tkinter"], github: "https://github.com/dilkihewage/Calculator-Python"
    },
    {
        id: "hobbies-website", title: "Hobbies Website", category: "web", image: "hobby.PNG",
        description: "A website sharing information and blog content about hobbies.",
        technologies: ["HTML", "CSS", "JavaScript"], github: "https://github.com/dilkihewage/web-site-about-hobbies"
    },
    {
        id: "barcode-reader", title: "Barcode Reader", category: "web", image: "barcode.jpeg",
        description: "A browser-based barcode scanning project.",
        technologies: ["JavaScript"], github: "https://github.com/dilkihewage/barcode-generator"
    },
    {
        id: "bulb-challenge", title: "Bulb Challenge", category: "web", image: "bulb.jpeg",
        description: "A JavaScript challenge for dynamically switching bulbs on and off.",
        technologies: ["JavaScript", "HTML", "CSS"], github: "https://github.com/dilkihewage/bulb-challenge"
    },
    {
        id: "js-calculator", title: "JavaScript Calculator", category: "web", image: "caljs.jpeg",
        description: "A basic arithmetic calculator built with JavaScript.",
        technologies: ["JavaScript", "HTML", "CSS"], github: "https://github.com/dilkihewage/simplecalculator"
    },
    {
        id: "recipe-app", title: "Recipe Application", category: "mobile", image: "receipe.jpeg",
        description: "A mobile application concept for browsing recipes and meal ideas.",
        technologies: ["Mobile development"]
    },
    {
        id: "recipe-listing", title: "Recipe Listing App", category: "web", image: "receipe.jpeg",
        description: "A responsive recipe listing app with search and filtering features.",
        technologies: ["HTML", "CSS", "JavaScript"], github: "https://github.com/dilkihewage/odin-Recepies"
    },
    {
        id: "simple-game", title: "Blackjack Game", category: "web", image: "Blackjack.jpeg",
        description: "A browser-based implementation of the classic Blackjack card game.",
        technologies: ["JavaScript", "HTML", "CSS"], github: "https://github.com/dilkihewage/simple-game"
    },
    {
        id: "lanka-holidays", title: "Lanka Holidays Website Redesign", category: "design", image: "lanka holidays.png",
        description: "A high-fidelity desktop website redesign concept with micro-interactions.",
        technologies: ["Figma", "UI/UX"],
        live: "https://www.figma.com/proto/aYfUTmRRPkPWySFySzWyBK/Untitled?node-id=1087-1880&t=XNV5ajdyTFyT5U2r-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=358%3A505&show-proto-sidebar=1",
        source: "https://www.figma.com/design/aYfUTmRRPkPWySFySzWyBK/Untitled?node-id=0-1&t=Tyo2J5Rs2mlMMdvP-1"
    }
];

const certificates = [
    { title: "Introduction to Career Skills in Software Development", issuer: "LinkedIn Learning", file: "CertificateOfCompletion_Introduction to Career Skills in Software Development.pdf" },
    { title: "Programming Foundations: Object-Oriented Design", issuer: "LinkedIn Learning", file: "CertificateOfCompletion_Programming Foundations ObjectOriented Design.pdf" },
    { title: "React: Creating and Hosting a Full-Stack Site", issuer: "LinkedIn Learning", file: "CertificateOfCompletion_React Creating and Hosting a FullStack Site.pdf" },
    { title: "Python Programming", issuer: "University of Moratuwa", file: "Python_Programming_E-Certificate.pdf" },
    { title: "Python for Beginners", issuer: "University of Moratuwa", file: "Python_for_Beginners_E-Certificate.pdf" },
    { title: "Web Design for Beginners", issuer: "University of Moratuwa", file: "Web_Design_for_Beginners_E-Certificate.pdf" }
];

const education = [
    {
        date: "2022 – 2026",
        title: "BSc (Hons) in Information Technology",
        institution: "Sri Lanka Institute of Information Technology (SLIIT)",
        details: "Final-year undergraduate. Dean’s List recognition, Year 4 Semester 1. Weighted GPA: 3.4."
    }
];

const skillIconAssets = {
    "HTML5": "html.png", "CSS3": "css.png", "JavaScript": "js.webp", "React.js": "reacte.png",
    "Next.js": "dev.png", "Node.js": "node.png", "Express.js": "Express.jpeg", "Java": "java.png",
    "Spring Boot": "Spring Boot.jpeg", "Python": "python.png", "Kotlin": "Kotlin.png",
    "MySQL": "MySQL.jpeg", "MongoDB": "mongo.webp", "Figma": "figma.png", "Git": "git.png",
    "GitHub": "Github.png"
};

const dialog = document.querySelector("#detail-dialog");
const dialogContent = document.querySelector("#dialog-content");
const closeDialogButton = document.querySelector(".dialog-close");
let lastDialogTrigger = null;

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function showDialog(content, trigger) {
    lastDialogTrigger = trigger;
    dialogContent.innerHTML = content;
    dialog.showModal();
    closeDialogButton.focus();
}

function renderSkills() {
    document.querySelector("#skills-grid").innerHTML = skills.map(group => `
        <article class="skill-card reveal">
            <div class="skill-card-head"><h3>${group.title}</h3><span>${group.number}</span></div>
            <div class="skill-list">${group.items.map(item => {
                const icon = skillIconAssets[item];
                return `<span>${icon ? `<img src="assets/images/${encodeURIComponent(icon)}" alt="" loading="lazy" width="20" height="20">` : ""}${item}</span>`;
            }).join("")}</div>
        </article>
    `).join("");
}

function renderProjects() {
    const grid = document.querySelector("#projects-grid");
    grid.innerHTML = projects.map((project, index) => `
        <article class="project-card reveal${project.featured ? " project-featured" : ""}" data-category="${project.category}" data-project="${project.id}" style="--card-order:${index}">
            <div class="project-image">
                <img src="assets/images/${encodeURIComponent(project.image)}" alt="${escapeHtml(project.title)} project preview" loading="lazy" width="720" height="480">
                <span class="project-category">${escapeHtml(project.category === "design" ? "UI/UX design" : project.category)}</span>
                ${project.featured ? `<span class="project-featured-tag">Featured</span>` : ""}
            </div>
            <div class="project-body">
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.description)}</p>
                <div class="tech-tags">${project.technologies.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
                <div class="project-actions">
                    <button class="text-action project-details" type="button" data-project-id="${project.id}">Project details <span aria-hidden="true">↗</span></button>
                    ${project.github ? `<a class="text-action" href="${project.github}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>` : ""}
                    ${project.live ? `<a class="text-action" href="${project.live}" target="_blank" rel="noopener noreferrer">Prototype <span aria-hidden="true">↗</span></a>` : ""}
                </div>
            </div>
        </article>
    `).join("");
}

function renderEducation() {
    document.querySelector("#education-timeline").innerHTML = education.map(item => `
        <article class="timeline-item reveal">
            <div class="timeline-dot" aria-hidden="true"></div>
            <div class="timeline-card">
                <time>${escapeHtml(item.date)}</time>
                <h3>${escapeHtml(item.title)}</h3>
                <span class="institution">${escapeHtml(item.institution)}</span>
                <p>${escapeHtml(item.details)}</p>
            </div>
        </article>
    `).join("");
}

function renderCertificates() {
    document.querySelector("#certificates-grid").innerHTML = certificates.map(certificate => `
        <article class="certificate-card reveal">
            <div class="certificate-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"/><path d="M8.5 12 7 21l5-3 5 3-1.5-9"/></svg>
            </div>
            <div><h3>${escapeHtml(certificate.title)}</h3><p>${escapeHtml(certificate.issuer)}</p></div>
            <button class="certificate-view" type="button" data-certificate="${encodeURIComponent(certificate.file)}" data-title="${escapeHtml(certificate.title)}">View certificate</button>
        </article>
    `).join("");
}

function showProject(projectId, trigger) {
    const project = projects.find(item => item.id === projectId);
    if (!project) return;
    const links = [
        project.github ? `<a class="button button-secondary" href="${project.github}" target="_blank" rel="noopener noreferrer">View GitHub repository ↗</a>` : "",
        project.live ? `<a class="button button-secondary" href="${project.live}" target="_blank" rel="noopener noreferrer">Open prototype ↗</a>` : ""
    ].filter(Boolean).join("");
    showDialog(`
        <p class="section-kicker">${escapeHtml(project.category === "design" ? "UI/UX design" : project.category)} project</p>
        <h2 id="dialog-title">${escapeHtml(project.title)}</h2>
        <img class="dialog-project-image" src="assets/images/${encodeURIComponent(project.image)}" alt="${escapeHtml(project.title)} project preview">
        <h3>Overview</h3><p>${escapeHtml(project.description)}</p>
        <h3>Technologies & focus</h3><div class="tech-tags">${project.technologies.map(tag => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
        ${links ? `<div class="dialog-actions">${links}</div>` : ""}
    `, trigger);
}

renderSkills();
renderProjects();
renderEducation();
renderCertificates();

const menuButton = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navMore = document.querySelector(".nav-more");

function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    navLinks.classList.remove("open");
    document.body.classList.remove("menu-open");
    navMore.open = false;
}

menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    navLinks.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
});

navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") closeMenu();
});

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = savedTheme || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

function applyTheme(theme) {
    if (theme === "dark") delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    themeToggle.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
}

applyTheme(preferredTheme);
themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
});

document.querySelector(".project-filters").addEventListener("click", event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    document.querySelectorAll(".project-filters button").forEach(filterButton => {
        const selected = filterButton === button;
        filterButton.classList.toggle("active", selected);
        filterButton.setAttribute("aria-pressed", String(selected));
    });
    document.querySelectorAll(".project-card").forEach(card => {
        card.classList.toggle("hidden", button.dataset.filter !== "all" && card.dataset.category !== button.dataset.filter);
    });
});

document.querySelector("#projects-grid").addEventListener("click", event => {
    const button = event.target.closest("[data-project-id]");
    if (button) showProject(button.dataset.projectId, button);
});

document.querySelector("#certificates-grid").addEventListener("click", event => {
    const button = event.target.closest("[data-certificate]");
    if (!button) return;
    const title = escapeHtml(button.dataset.title);
    const file = button.dataset.certificate;
    const url = `assets/certificates/${file}`;
    showDialog(`
        <p class="section-kicker">Certificate</p><h2 id="dialog-title">${title}</h2>
        <iframe class="certificate-frame" src="${url}" title="${title} PDF preview"></iframe>
        <div class="dialog-actions"><a class="button button-secondary" href="${url}" target="_blank" rel="noopener noreferrer">Open PDF in new tab ↗</a></div>
    `, button);
});

closeDialogButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
    dialogContent.innerHTML = "";
    if (lastDialogTrigger?.isConnected) lastDialogTrigger.focus();
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
} else {
    document.querySelectorAll(".reveal").forEach(element => element.classList.add("visible"));
}

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            document.querySelectorAll(".nav-links a").forEach(link => {
                link.classList.toggle("active", link.dataset.section === entry.target.id);
            });
            navMore.classList.toggle("active", Boolean(navMore.querySelector(`a[data-section="${entry.target.id}"]`)));
        });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    document.querySelectorAll("main section[id]").forEach(section => sectionObserver.observe(section));
}

function updateScrollProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    document.querySelector(".scroll-progress").style.width = `${progress}%`;
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();
document.querySelector("#current-year").textContent = new Date().getFullYear();
