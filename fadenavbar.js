// Highlights the navigation link for the section currently on screen.
const navLinks = [...document.querySelectorAll('.navbar a')];
const sections = [...document.querySelectorAll('.content section[id]')];

if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver((entries) => {
        const visible = entries.find(entry => entry.isIntersecting);
        if (!visible) return;

        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${visible.target.id}`);
        });
    }, { rootMargin: '-20% 0px -70% 0px' });

    sections.forEach(section => observer.observe(section));
}
