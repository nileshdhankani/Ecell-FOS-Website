document.addEventListener('DOMContentLoaded', () => {
    // Select all navigation links
    const navLinks = document.querySelectorAll('nav a, .cta-button, .card-link, .back-to-blog');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const destination = link.href;

            // Check if it's a link to another page on the same site
            if (link.hostname === window.location.hostname) {
                // Prevent the browser from navigating immediately
                e.preventDefault();

                // Add the fade-out class to the body
                document.body.classList.add('fade-out');

                // Wait for the animation to finish, then navigate
                setTimeout(() => {
                    window.location.href = destination;
                }, 100); // This duration should match your CSS animation time!
            }
        });
    });
});