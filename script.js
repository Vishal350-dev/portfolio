const contactForm = document.querySelector('form');
const revealItems = document.querySelectorAll('.reveal');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const sections = document.querySelectorAll('main section[id], header#home');

if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
        event.preventDefault();
        const submitButton = contactForm.querySelector('button[type="submit"]');
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        setTimeout(() => {
            alert('Thanks for your message! I will get back to you soon.');
            contactForm.reset();
            submitButton.textContent = 'Send Message';
            submitButton.disabled = false;
        }, 750);
    });
}

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealItems.forEach((item) => observer.observe(item));
}

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.target.id) return;
        const navLink = document.querySelector(`.navbar-nav .nav-link[href="#${entry.target.id}"]`);
        if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove('active'));
            if (navLink) navLink.classList.add('active');
        }
    });
}, { threshold: 0.45 });

sections.forEach((section) => sectionObserver.observe(section));
