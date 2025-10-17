document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger-menu');
    const mobileNav = document.querySelector('.mobile-nav');

    hamburger.addEventListener('click', () => {
        // This now toggles the 'active' class on BOTH the icon and the menu
        hamburger.classList.toggle('active');
        mobileNav.classList.toggle('active');
    });
});