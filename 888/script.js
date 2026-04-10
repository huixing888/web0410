document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const reveals = document.querySelectorAll('.reveal-text');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Reveal animations using Intersection Observer
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // observer.unobserve(entry.target); // Keep observing if we want it to repeat, or unobserve for performance
            }
        });
    }, revealOptions);

    reveals.forEach(el => {
        revealObserver.observe(el);
    });

    // Stagger reveal for the hero section
    const heroTexts = document.querySelectorAll('#hero .reveal-text');
    heroTexts.forEach((text, index) => {
        setTimeout(() => {
            text.classList.add('active');
        }, 300 * (index + 1));
    });

    // Add reveal class to other sections as well
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(header => {
        header.classList.add('reveal-text');
        revealObserver.observe(header);
    });

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        item.classList.add('reveal-text');
        revealObserver.observe(item);
    });
});
