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