const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {

    // Close mobile navigation
    const closeMenu = (returnFocus = false) => {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        siteNav.style.display = 'none';

        if (returnFocus) {
            menuToggle.focus();
        }
    };

    // Toggle mobile navigation
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';

        if (isExpanded) {
            closeMenu();
        } else {
            menuToggle.setAttribute('aria-expanded', 'true');
            menuToggle.setAttribute('aria-label', 'Close navigation menu');
            siteNav.style.display = 'block';
        }
    });

    // Close menu when a navigation link is selected
    siteNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => closeMenu());
    });

    // Close menu when Escape is pressed
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeMenu(true);
        }
    });

    // Close menu when clicking outside the navigation
    document.addEventListener('click', (event) => {
        if (
            menuToggle.getAttribute('aria-expanded') === 'true' &&
            !siteNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

}
/* =========================
   PROJECT GALLERY
========================= */

const projectCards = document.querySelectorAll(".project-card");

function activateProjectCard(selectedCard) {
    projectCards.forEach((card) => {
        const trigger = card.querySelector(
            ".project-card__trigger"
        );

        const isSelected = card === selectedCard;

        card.classList.toggle("is-active", isSelected);
        trigger.setAttribute(
            "aria-expanded",
            String(isSelected)
        );
    });
}

projectCards.forEach((card) => {
    const trigger = card.querySelector(
        ".project-card__trigger"
    );

    // Desktop: expand on hover
    card.addEventListener("mouseenter", () => {
        if (window.matchMedia("(hover: hover)").matches) {
            activateProjectCard(card);
        }
    });

    // Mobile and keyboard: activate on click
    trigger.addEventListener("click", () => {
        activateProjectCard(card);
    });

    // Keyboard: expand when focused
    trigger.addEventListener("focus", () => {
        activateProjectCard(card);
    });
});
/* =========================
   HOMEPAGE HERO GALLERY
========================= */

const heroImages = document.querySelectorAll(
    ".hero-gallery__image"
);

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

if (heroImages.length > 1 && !prefersReducedMotion.matches) {

    let currentImage = 0;

    setInterval(() => {

        heroImages[currentImage].classList.remove("is-active");

        currentImage = (currentImage + 1) % heroImages.length;

        heroImages[currentImage].classList.add("is-active");

    }, 6500);

}
/* =========================
   PROJECT ENQUIRY FORM
========================= */

const enquiryForm = document.querySelector("#project-enquiry-form");

if (enquiryForm) {
    const formSteps = enquiryForm.querySelectorAll(".form-step");
    const progressText = enquiryForm.querySelector(".form-progress__text");
    const progressLabels = progressText.querySelectorAll("span");
    const progressBar = enquiryForm.querySelector(".form-progress__bar");

    const backButton = enquiryForm.querySelector(".form-back");
    const nextButton = enquiryForm.querySelector(".form-next");
    const submitButton = enquiryForm.querySelector(".form-submit");

    let currentStep = 0;

    function updateFormStep(focusHeading = false) {
        formSteps.forEach((step, index) => {
            step.hidden = index !== currentStep;
        });
        if (focusHeading) {
            const heading = formSteps[currentStep].querySelector("h3");
            heading.setAttribute("tabindex", "-1");
            heading.focus();
        }

        const stepNumber = currentStep + 1;
        const progressPercentage = stepNumber * 20;

        progressLabels[0].textContent = `Step ${stepNumber} of 5`;
        progressLabels[1].textContent = `${progressPercentage}% complete`;

        progressBar.style.width = `${progressPercentage}%`;

        backButton.hidden = currentStep === 0;
        nextButton.hidden = currentStep === formSteps.length - 1;
        submitButton.hidden = currentStep !== formSteps.length - 1;

        const stepHeading = formSteps[currentStep].querySelector("h3");

        if (stepHeading) {
            stepHeading.focus();
        }
    }

    function validateCurrentStep() {
        const currentFields = formSteps[currentStep].querySelectorAll(
            "input, select, textarea"
        );

        for (const field of currentFields) {
            if (!field.checkValidity()) {
                field.reportValidity();
                return false;
            }
        }

        return true;
    }

    nextButton.addEventListener("click", () => {
        if (!validateCurrentStep()) {
            return;
        }

        if (currentStep < formSteps.length - 1) {
            currentStep++;
            updateFormStep(true);
        }
    });

    backButton.addEventListener("click", () => {
        if (currentStep > 0) {
            currentStep--;
            updateFormStep(true);
        }
    });

    enquiryForm.addEventListener("submit", (event) => {
        if (!validateCurrentStep()) {
            event.preventDefault();
            return;
        }

        event.preventDefault();

        // Submission will be connected after the form is styled and tested.
        alert("Thank you! The form is ready for submission setup.");
    });

    updateFormStep();
}
/* =========================
   OUR APPROACH — CARD INTERACTION
========================= */

const approachTriggers = document.querySelectorAll(
    ".about-approach__trigger"
);

approachTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
        const isExpanded = trigger.getAttribute("aria-expanded") === "true";

        // Close all other cards.
        approachTriggers.forEach((otherTrigger) => {
            otherTrigger.setAttribute("aria-expanded", "false");
        });

        // Toggle the selected card.
        trigger.setAttribute("aria-expanded", String(!isExpanded));
    });
});
