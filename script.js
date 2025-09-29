document.addEventListener('DOMContentLoaded', function() {


    // --- FUNÇÃO DE ROLAGEM SUAVE CUSTOMIZADA ---
    function customSmoothScroll(targetPosition, duration = 800) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const progress = Math.min(timeElapsed / duration, 1);
            const ease = progress < 0.5 ? 2 * progress * progress : -1 + (4 - 2 * progress) * progress;
            window.scrollTo(0, startPosition + distance * ease);
            if (timeElapsed < duration) {
                requestAnimationFrame(animation);
            }
        }
        requestAnimationFrame(animation);
    }
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    internalLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === "#") {
                customSmoothScroll(0);
                return;
            }
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                customSmoothScroll(offsetPosition);
            }
        });
    });


    // --- INTERAÇÃO 1: CARDS DE PRINCÍPIOS (FLIP) ---
    const principleCards = document.querySelectorAll('.principle-card');
    principleCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });


    // --- INTERAÇÃO 2: CONTADORES ANIMADOS ---
    const counters = document.querySelectorAll('.counter-item h3');
    const animateCounters = (counter) => {
        const target = +counter.getAttribute('data-target');
        const speed = 200;
        const increment = target / speed;
        let currentCount = 0;
        const updateCount = () => {
            if (currentCount < target) {
                currentCount += increment;
                counter.innerText = Math.ceil(currentCount);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    };
    const numbersSection = document.querySelector('#numeros');
    if (numbersSection) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    counters.forEach(animateCounters);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counterObserver.observe(numbersSection);
    }
   
    // --- LÓGICA DOS MARCOS HISTÓRICOS (Substituiu o Quiz) ---
    // Nenhuma lógica JS específica é necessária para esta seção,
    // pois a animação de reveal é cuidada abaixo.


    // ======================================================
    // === ANIMAÇÃO DE REVEAL (ATUALIZADA PARA REPETIR) =====
    // ======================================================
    const revealElements = document.querySelectorAll('.reveal');


    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Se o elemento está entrando na tela (intersecting)
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
            // Se o elemento está saindo da tela
            else {
                entry.target.classList.remove('is-visible');
            }
        });
    }, {
        threshold: 0.15 // Gatilho da animação quando 15% do elemento está visível
    });


    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


});
// --- LÓGICA DO ACCORDION (FAQ) ---
const accordionItems = document.querySelectorAll('.accordion-item');


accordionItems.forEach(item => {
    const question = item.querySelector('.accordion-question');
    question.addEventListener('click', () => {
        // Fecha todos os outros itens para que apenas um fique aberto de cada vez
        accordionItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });


        // Abre ou fecha o item clicado
        item.classList.toggle('active');
    });
});
