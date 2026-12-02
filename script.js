(() => {
    const html = document.documentElement;
    const themeToggle = document.getElementById("theme-toggle");
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const copyButtons = document.querySelectorAll(".copy-btn");
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");
    const toast = document.getElementById("toast");
    const yearEl = document.getElementById("year");
    const backToTopBtn = document.getElementById("back-to-top");

    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    const skillSearchInput = document.getElementById("skill-search");
    const skillGroups = document.querySelectorAll(".skill-group");
    const skillsEmpty = document.getElementById("skills-empty");

    const resumeModal = document.getElementById("resume-modal");
    const openResumeBtns = document.querySelectorAll("[data-open-resume]");
    const closeResumeBtn = document.getElementById("close-resume");

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }

    // Persistent Light/Dark Theme Switcher (Very Light Default)
    const THEME_KEY = "pks-theme-v2";
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") {
        html.setAttribute("data-theme", savedTheme);
    } else {
        html.setAttribute("data-theme", "light");
    }

    themeToggle?.addEventListener("click", () => {
        const nextTheme = html.getAttribute("data-theme") === "light" ? "dark" : "light";
        html.setAttribute("data-theme", nextTheme);
        localStorage.setItem(THEME_KEY, nextTheme);
    });

    // Mobile Menu Drawer
    menuToggle?.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks?.querySelectorAll("a, button").forEach((item) => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle?.setAttribute("aria-expanded", "false");
        });
    });

    // Toast Notification Helper
    let toastTimer;
    function showToast(message) {
        if (!toast) return;
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
    }

    // Copy Email / Phone with "Copied!" Feedback
    copyButtons.forEach((btn) => {
        btn.addEventListener("click", async () => {
            const value = btn.getAttribute("data-copy") || "";
            const defaultLabel = btn.getAttribute("data-default-label") || "Copy";
            try {
                await navigator.clipboard.writeText(value);
                btn.textContent = "Copied!";
                showToast("Copied!");
            } catch {
                showToast(`Value: ${value}`);
            }
            setTimeout(() => {
                btn.textContent = defaultLabel;
            }, 2000);
        });
    });

    // Project Category Filters
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            const filter = btn.getAttribute("data-filter") || "all";
            filterBtns.forEach((b) => b.classList.remove("active"));
            btn.classList.add("active");

            projectCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                const show = filter === "all" || category === filter;
                card.classList.toggle("hidden", !show);
                if (show) {
                    card.classList.add("is-visible");
                }
            });
        });
    });

    // Searchable Skills List
    skillSearchInput?.addEventListener("input", () => {
        const query = skillSearchInput.value.trim().toLowerCase();
        let totalVisible = 0;

        skillGroups.forEach((group) => {
            const pills = group.querySelectorAll(".skill-pill");
            let groupMatches = 0;

            pills.forEach((pill) => {
                const text = pill.textContent.toLowerCase();
                const keywords = (pill.getAttribute("data-skill") || "").toLowerCase();
                const isMatch = !query || text.includes(query) || keywords.includes(query);
                pill.classList.toggle("hidden", !isMatch);
                if (isMatch) {
                    groupMatches += 1;
                    totalVisible += 1;
                }
            });

            group.classList.toggle("hidden", groupMatches === 0);
        });

        skillsEmpty?.classList.toggle("hidden", totalVisible > 0);
    });

    // Resume Modal Controls
    function openResumeModal() {
        if (!resumeModal) return;
        resumeModal.hidden = false;
        resumeModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    }

    function closeResumeModal() {
        if (!resumeModal) return;
        resumeModal.hidden = true;
        resumeModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    openResumeBtns.forEach((btn) => btn.addEventListener("click", openResumeModal));
    closeResumeBtn?.addEventListener("click", closeResumeModal);
    resumeModal?.addEventListener("click", (event) => {
        if (event.target === resumeModal) {
            closeResumeModal();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && resumeModal && !resumeModal.hidden) {
            closeResumeModal();
        }
    });

    // Contact Form Mailto Composer with Clear Feedback
    contactForm?.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("sender-name").value.trim();
        const subject = document.getElementById("sender-subject").value.trim();
        const message = document.getElementById("sender-msg").value.trim();
        const body = `Hi Prateek,\n\n${message}\n\nBest regards,\n${name}`;
        const mailtoUrl =
            `mailto:prateekkumarsingh321@gmail.com` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        if (formStatus) {
            formStatus.textContent = "Opening your email app with your pre-filled message...";
        }
        showToast("Opening your email app...");
        window.location.href = mailtoUrl;
    });

    // Floating Back-to-Top Visibility & Click
    function updateBackToTop() {
        if (!backToTopBtn) return;
        backToTopBtn.classList.toggle("visible", window.scrollY > 360);
    }

    window.addEventListener("scroll", updateBackToTop, { passive: true });
    updateBackToTop();

    backToTopBtn?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    });

    // Scroll Reveal Animations (Respects prefers-reduced-motion)
    const revealEls = document.querySelectorAll(".reveal");
    if (!prefersReducedMotion && "IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        revealEls.forEach((el) => revealObserver.observe(el));
    } else {
        revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    // Active Section Indicator in Sticky Navbar
    const sections = document.querySelectorAll("main section[id]");
    const navAnchors = document.querySelectorAll(".nav-links a.nav-link");
    if ("IntersectionObserver" in window && sections.length) {
        const sectionObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) return;
                    const id = entry.target.getAttribute("id");
                    navAnchors.forEach((item) => {
                        item.classList.toggle("active", item.getAttribute("href") === `#${id}`);
                    });
                });
            },
            { rootMargin: "-38% 0px -52% 0px" }
        );
        sections.forEach((sec) => sectionObserver.observe(sec));
    }
})();
