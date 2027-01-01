
document.addEventListener("DOMContentLoaded", function () {

    /* ==========================================
       PROJECT SELECTION - CLOSED INITIALLY
    ========================================== */

    const tabs = document.querySelectorAll(".hc-project-tab");
    const panels = document.querySelectorAll(".hc-project-panel");

    function closeAllProjects() {

        tabs.forEach(tab => {
            tab.classList.remove("active");
            tab.setAttribute("aria-selected", "false");
            tab.setAttribute("tabindex", "0");
        });

        panels.forEach(panel => {
            panel.classList.remove("active");
            panel.hidden = true;
        });

    }

    function toggleProject(projectName) {

        const selectedTab = document.querySelector(
            `.hc-project-tab[data-project="${projectName}"]`
        );

        const selectedPanel = document.querySelector(
            `.hc-project-panel[data-panel="${projectName}"]`
        );

        if (!selectedTab || !selectedPanel) return;

        const isAlreadyOpen = selectedTab.classList.contains("active");

        // Close both first
        closeAllProjects();

        // If already selected, leave both closed
        if (isAlreadyOpen) return;

        // Open only the selected project
        selectedTab.classList.add("active");
        selectedTab.setAttribute("aria-selected", "true");

        selectedPanel.hidden = false;

        // Restart opening animation
        void selectedPanel.offsetWidth;

        selectedPanel.classList.add("active");

        // Smoothly bring selected content into view
        setTimeout(() => {
            selectedPanel.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        }, 120);

    }


    tabs.forEach(tab => {

        tab.addEventListener("click", function () {

            toggleProject(this.dataset.project);

        });

        tab.addEventListener("keydown", function (event) {

            if (
                event.key === "Enter" ||
                event.key === " "
            ) {
                event.preventDefault();
                toggleProject(this.dataset.project);
            }

            if (
                event.key === "ArrowRight" ||
                event.key === "ArrowLeft"
            ) {

                event.preventDefault();

                const currentIndex = Array.from(tabs).indexOf(this);

                const nextIndex =
                    event.key === "ArrowRight"
                        ? (currentIndex + 1) % tabs.length
                        : (currentIndex - 1 + tabs.length) % tabs.length;

                tabs[nextIndex].focus();

            }

        });

    });


    // IMPORTANT: Never open a project automatically
    closeAllProjects();


    /* ==========================================
       SCROLL REVEAL ANIMATION
    ========================================== */

    const revealElements = document.querySelectorAll(
        ".hc-value-card, " +
        ".hc-project-heading, " +
        ".hc-project-selector, " +
        ".hc-challenge-heading, " +
        ".hc-challenge-side, " +
        ".hc-solution-side, " +
        ".hc-phase-card, " +
        ".hc-project-proof"
    );

    revealElements.forEach(element => {
        element.classList.add("hc-reveal");
    });


    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("hc-visible");

                        currentObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -25px 0px"
            }
        );

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("hc-visible");
        });

    }

});
