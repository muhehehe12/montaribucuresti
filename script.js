document.addEventListener('DOMContentLoaded', () => {

    // 1. Preloader Controler & Activare Buton Sticky WhatsApp
    const preloader = document.getElementById('preloader');
    const whatsappWidget = document.getElementById('whatsapp-widget');

    window.addEventListener('load', () => {
        setTimeout(() => {
            if (preloader) {
                preloader.style.opacity = '0';
                setTimeout(() => {
                    preloader.style.display = 'none';
                    
                    // Afișează butonul de WhatsApp după eliminarea ecranului de încărcare
                    if (whatsappWidget) {
                        whatsappWidget.classList.add('is-visible');
                    }
                }, 600);
            }
        }, 400);
    });

    // 2. Modificare Fundal Navigație la Scroll (Efect de Top-Bar)
    const mainNav = document.getElementById('main-nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            mainNav.classList.add('scrolled');
        } else {
            mainNav.classList.remove('scrolled');
        }
    });

    // 3. Animații Native Fluide la Scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target); // Rulează o singură dată pentru fluiditate curată
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 4. Sistem Schimbare Limbă Nativă (RO / EN)
    const bodyElement = document.body;
    const btnEn = document.getElementById('btn-en');
    const btnRo = document.getElementById('btn-ro');

    if (btnEn && btnRo) {
        btnEn.addEventListener('click', () => {
            bodyElement.className = 'lang-en';
            btnEn.classList.add('active');
            btnRo.classList.remove('active');
        });

        btnRo.addEventListener('click', () => {
            bodyElement.className = 'lang-ro';
            btnEn.classList.remove('active');
            btnRo.classList.add('active');
        });
    }
});
