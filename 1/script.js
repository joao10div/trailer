// Modo escuro/claro
const toggleMode = document.getElementById('toggle-mode');
toggleMode.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    toggleMode.textContent = document.body.classList.contains('light-mode') ? 'Modo Escuro' : 'Modo Claro';
});

// Efeito sonoro no botão do trailer
const trailerBtn = document.getElementById('trailer-btn');
const thunderSound = document.getElementById('thunder-sound');

trailerBtn.addEventListener('mouseenter', () => {
    thunderSound.currentTime = 0;
    thunderSound.volume = 0.3;
    thunderSound.play().catch(err => console.log('Audioplay prevented:', err));
});

// Efeitos de rolagem com parallax
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const hero = document.getElementById('hero');
    hero.style.backgroundPositionY = `${scrollPosition * 0.5}px`;

    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top + scrollPosition;
        if (sectionTop < scrollPosition + window.innerHeight - 100) {
            section.style.opacity = 1;
            section.style.transform = 'translateY(0)';
        }
    });
});

// Inicializar animações
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = 0;
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

// Lógica do Carrossel
const carouselSlide = document.querySelector('.carousel-slide');
const carouselCards = document.querySelectorAll('.carousel-slide .elenco-card');
const prevBtn = document.querySelector('.carousel-button.prev');
const nextBtn = document.querySelector('.carousel-button.next');

let counter = 0;
let cardWidth = carouselCards[0].clientWidth;

nextBtn.addEventListener('click', () => {
    if (counter >= carouselCards.length - 1) {
        counter = 0;
    } else {
        counter++;
    }
    updateCarousel();
});

prevBtn.addEventListener('click', () => {
    if (counter <= 0) {
        counter = carouselCards.length - 1;
    } else {
        counter--;
    }
    updateCarousel();
});

function updateCarousel() {
    cardWidth = carouselCards[0].clientWidth;
    carouselSlide.style.transform = `translateX(${-cardWidth * counter}px)`;
}

// Ajustar o carrossel ao redimensionar a janela
window.addEventListener('resize', () => {
    updateCarousel();
});

// Lógica do botão Voltar ao Topo
const backToTopButton = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Lógica do Contador Regressivo
const launchDate = new Date('2021-06-03T00:00:00').getTime();

const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = launchDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(Math.abs(days)).padStart(2, '0');
    document.getElementById('hours').textContent = String(Math.abs(hours)).padStart(2, '0');
    document.getElementById('minutes').textContent = String(Math.abs(minutes)).padStart(2, '0');
    document.getElementById('seconds').textContent = String(Math.abs(seconds)).padStart(2, '0');

    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById('timer').innerHTML = '<p class="released">Disponível Agora!</p>';
        document.querySelector('.release-message').textContent = 'Assista nos cinemas e plataformas digitais!';
    }
}, 1000);

// Efeito de texto glitch no título
const glitchText = document.querySelector('.glitch');
setInterval(() => {
    if (Math.random() > 0.95) {
        glitchText.style.animation = 'none';
        setTimeout(() => {
            glitchText.style.animation = 'glitch 0.3s ease';
        }, 10);
    }
}, 3000);

// Cursor customizado (efeito sangue)
const cursor = document.createElement('div');
cursor.classList.add('custom-cursor');
document.body.appendChild(cursor);

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Efeito de fade-in nas imagens da galeria
const galleryImages = document.querySelectorAll('#gallery .photo-grid img');
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
};

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'scale(1)';
        }
    });
}, observerOptions);

galleryImages.forEach(img => {
    img.style.opacity = '0';
    img.style.transform = 'scale(0.8)';
    img.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    imageObserver.observe(img);
});

// Efeito de tremor na página ao clicar no botão CTA
const ctaButtons = document.querySelectorAll('.cta-button, .btn');
ctaButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (!btn.getAttribute('href').startsWith('http')) {
            e.preventDefault();
            document.body.style.animation = 'shake 0.5s ease';
            setTimeout(() => {
                document.body.style.animation = '';
            }, 500);
        }
    });
});

// Scroll suave para âncoras
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});