document.addEventListener('DOMContentLoaded', () => {
    const heroContent = document.querySelector('.hero-content');
    const ctaButton = document.getElementById('cta-button');
    const menuSection = document.querySelector('#menu');
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    const hero = document.getElementById('hero');

    if (heroContent) {
        requestAnimationFrame(() => {
            heroContent.classList.add('visible');
        });
    }

    if (ctaButton && menuSection) {
        ctaButton.addEventListener('click', () => {
            menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = link.getAttribute('href').slice(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    const observerOptions = {
        threshold: 0.2,
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach((element) => revealObserver.observe(element));

    window.addEventListener('scroll', () => {
        const offset = window.scrollY * 0.1;
        if (hero) {
            hero.style.backgroundPosition = `center ${50 + offset}%`;
        }
    });
});
