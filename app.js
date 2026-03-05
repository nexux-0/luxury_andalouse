

lucide.createIcons();

gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    initAnimations();
    initNavbar();
});

function initAnimations() {

    gsap.fromTo("#hero-img", 
        { scale: 1.1 }, 
        { scale: 1, duration: 2, ease: "power2.out" }
    );
    
    gsap.fromTo(".gs-reveal", 
        { y: 30, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out", delay: 0.5 }
    );


    const fadeUpElements = document.querySelectorAll('.gs-fade-up');
    fadeUpElements.forEach(el => {
        gsap.fromTo(el,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    const fadeLeftElements = document.querySelectorAll('.gs-fade-left');
    fadeLeftElements.forEach(el => {
        gsap.fromTo(el,
            { x: 50, opacity: 0 },
            {
                x: 0,
                opacity: 1,
                duration: 1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                }
            }
        );
    });
}

function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.classList.replace('py-4', 'py-2');
        } else {
            navbar.classList.remove('scrolled');
            navbar.classList.replace('py-2', 'py-4');
        }
    });
}
