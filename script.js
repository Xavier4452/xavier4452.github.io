
// =====================================
// DX - DESIGNER XAVIER
// JAVASCRIPT PRINCIPAL
// =====================================


/* =================================
   DX - MENU RESPONSIVO
================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", function () {

        navigation.classList.toggle("active");

        const menuAberto = navigation.classList.contains("active");

        menuToggle.textContent = menuAberto ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-label",
            menuAberto ? "Fechar menu" : "Abrir menu"
        );
    });

    navigation.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navigation.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-label", "Abrir menu");
        });
    });
}

// ANIMAÇÕES AO DESCER A PÁGINA

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(
    ".value-card, .service-card, .portfolio-item, .about-content"
).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});

// ANO AUTOMÁTICO NO FOOTER

const footerText = document.querySelector(".footer > span");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} DX – Designer Xavier. Todos os direitos reservados.`;

}

// ANIMAÇÃO DOS BOTÕES

document.querySelectorAll(".btn-primary, .btn-outline").forEach(button => {

    button.addEventListener("mouseenter", () => {
        button.style.transition = "0.3s ease";
    });

});

console.log("DX Designer Xavier carregado com sucesso!");


/* =================================
   DX - BANNER ROTATIVO AUTOMÁTICO
================================= */

const bannerSlides = document.querySelectorAll(".banner-slide");
const bannerDots = document.querySelectorAll(".banner-dots button");
const bannerNext = document.querySelector(".banner-next");
const bannerPrev = document.querySelector(".banner-prev");

let bannerAtual = 0;
let bannerInterval;

function mostrarBanner(indice) {
    bannerSlides.forEach(slide => slide.classList.remove("active"));
    bannerDots.forEach(dot => dot.classList.remove("active"));

    bannerAtual = (indice + bannerSlides.length) % bannerSlides.length;

    bannerSlides[bannerAtual].classList.add("active");
    bannerDots[bannerAtual].classList.add("active");
}

function proximoBanner() {
    mostrarBanner(bannerAtual + 1);
}

function bannerAnterior() {
    mostrarBanner(bannerAtual - 1);
}

function iniciarBannerAutomatico() {
    clearInterval(bannerInterval);
    bannerInterval = setInterval(proximoBanner, 5000);
}

if (bannerSlides.length && bannerDots.length) {
    bannerNext.addEventListener("click", () => {
        proximoBanner();
        iniciarBannerAutomatico();
    });

    bannerPrev.addEventListener("click", () => {
        bannerAnterior();
        iniciarBannerAutomatico();
    });

    bannerDots.forEach((dot, indice) => {
        dot.addEventListener("click", () => {
            mostrarBanner(indice);
            iniciarBannerAutomatico();
        });
    });

    mostrarBanner(0);
    iniciarBannerAutomatico();
}


/* DX - INTERACTIVE PARTICLES SYSTEM */

const canvas = document.getElementById("dx-particles");
const ctx = canvas ? canvas.getContext("2d") : null;

if (canvas && ctx) {

    let particles = [];
    let width = window.innerWidth;
    let height = window.innerHeight;

    const mouse = {
        x: null,
        y: null,
        active: false
    };

    const colors = ["#C8102E", "#C0C0C0"];

    function resizeCanvas() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * ratio;
        canvas.height = height * ratio;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        const total = width < 768 ? 25 : 55;

        particles = Array.from({ length: total }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.8 + 0.7,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
            alpha: Math.random() * 0.5 + 0.3,
            phase: Math.random() * Math.PI * 2,
            color: colors[Math.floor(Math.random() * colors.length)]
        }));
    }

    function updateMouse(x, y) {
        mouse.x = x;
        mouse.y = y;
        mouse.active = true;
    }

    window.addEventListener("mousemove", e => {
        updateMouse(e.clientX, e.clientY);
    });

    window.addEventListener("touchmove", e => {
        if (e.touches.length) {
            updateMouse(
                e.touches[0].clientX,
                e.touches[0].clientY
            );
        }
    }, { passive: true });

    window.addEventListener("touchend", () => {
        mouse.active = false;
    });

    window.addEventListener("mouseout", e => {
        if (!e.relatedTarget) mouse.active = false;
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);

        const time = performance.now() * 0.001;

        particles.forEach((p, index) => {

            // Movimento natural
            p.x += p.speedX;
            p.y += p.speedY;

            // Limites do ecrã
            if (p.x < 0 || p.x > width) p.speedX *= -1;
            if (p.y < 0 || p.y > height) p.speedY *= -1;

            // Brilho pulsante
            const pulse = 0.5 + Math.sin(time * 2 + p.phase) * 0.3;

            // Reação ao rato
            if (mouse.active) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120 && distance > 0) {
                    const force = (120 - distance) / 120;

                    p.x += (dx / distance) * force * 2.5;
                    p.y += (dy / distance) * force * 2.5;
                }
            }

            // Desenhar partículas
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

            ctx.globalAlpha = pulse;
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 12;
            ctx.shadowColor = p.color;
            ctx.fill();

            // Conectar partículas próximas
            for (let j = index + 1; j < particles.length; j++) {
                const other = particles[j];

                const dx = p.x - other.x;
                const dy = p.y - other.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 115) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(other.x, other.y);

                    ctx.globalAlpha = (1 - distance / 115) * 0.22;
                    ctx.strokeStyle = "#C8102E";
                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        });

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;

        requestAnimationFrame(animate);
    }

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);
}

/* DX - CONTACT PARTICLES */

const contactCanvas = document.getElementById("dx-contact-particles");
const contactCtx = contactCanvas
    ? contactCanvas.getContext("2d")
    : null;

if (contactCanvas && contactCtx) {

    let contactParticles = [];
    let contactWidth = 0;
    let contactHeight = 0;

    const contactMouse = {
        x: -1000,
        y: -1000,
        active: false
    };

    function resizeContactCanvas() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const rect = contactCanvas.getBoundingClientRect();

        contactWidth = rect.width;
        contactHeight = rect.height;

        contactCanvas.width = contactWidth * ratio;
        contactCanvas.height = contactHeight * ratio;

        contactCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

        const total = contactWidth < 768 ? 35 : 75;

        contactParticles = Array.from({ length: total }, () => ({
            x: Math.random() * contactWidth,
            y: Math.random() * contactHeight,
            size: Math.random() * 2 + 0.8,
            speedX: (Math.random() - 0.5) * 0.7,
            speedY: (Math.random() - 0.5) * 0.7,
            phase: Math.random() * Math.PI * 2,
            color: Math.random() > 0.5 ? "#C8102E" : "#C0C0C0"
        }));
    }

    function moveContactMouse(x, y) {
        const rect = contactCanvas.getBoundingClientRect();

        contactMouse.x = x - rect.left;
        contactMouse.y = y - rect.top;
        contactMouse.active = true;
    }

    contactCanvas.parentElement.addEventListener("mousemove", e => {
        moveContactMouse(e.clientX, e.clientY);
    });

    contactCanvas.parentElement.addEventListener("mouseleave", () => {
        contactMouse.active = false;
    });

    contactCanvas.parentElement.addEventListener("touchmove", e => {
        if (e.touches.length) {
            moveContactMouse(
                e.touches[0].clientX,
                e.touches[0].clientY
            );
        }
    }, { passive: true });

    contactCanvas.parentElement.addEventListener("touchend", () => {
        contactMouse.active = false;
    });

    function animateContactParticles() {
        contactCtx.clearRect(0, 0, contactWidth, contactHeight);

        const time = performance.now() * 0.001;

        contactParticles.forEach((p, i) => {

            p.x += p.speedX;
            p.y += p.speedY;

            if (p.x < 0 || p.x > contactWidth) p.speedX *= -1;
            if (p.y < 0 || p.y > contactHeight) p.speedY *= -1;

            // Reação ao rato
            if (contactMouse.active) {
                const dx = p.x - contactMouse.x;
                const dy = p.y - contactMouse.y;
                const distance = Math.hypot(dx, dy);

                if (distance < 140 && distance > 0) {
                    const force = (140 - distance) / 140;
                    p.x += dx / distance * force * 3;
                    p.y += dy / distance * force * 3;
                }
            }

            // Brilho pulsante
            const glow = 0.45 + Math.sin(time * 2 + p.phase) * 0.35;

            contactCtx.beginPath();
            contactCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            contactCtx.fillStyle = p.color;
            contactCtx.globalAlpha = glow;
            contactCtx.shadowBlur = 14;
            contactCtx.shadowColor = p.color;
            contactCtx.fill();

            // Ligações entre partículas
            for (let j = i + 1; j < contactParticles.length; j++) {
                const other = contactParticles[j];
                const distance = Math.hypot(p.x - other.x, p.y - other.y);

                if (distance < 125) {
                    contactCtx.beginPath();
                    contactCtx.moveTo(p.x, p.y);
                    contactCtx.lineTo(other.x, other.y);
                    contactCtx.strokeStyle = "#C8102E";
                    contactCtx.globalAlpha = (1 - distance / 125) * 0.25;
                    contactCtx.lineWidth = 0.8;
                    contactCtx.stroke();
                }
            }
        });

        contactCtx.globalAlpha = 1;
        contactCtx.shadowBlur = 0;

        requestAnimationFrame(animateContactParticles);
    }

    resizeContactCanvas();
    animateContactParticles();

    window.addEventListener("resize", resizeContactCanvas);
}

/* DX - CONTACT SCROLL REVEAL */

const contactSection = document.querySelector(".contact");

if (contactSection) {
    const contactObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                contactSection.classList.add("contact-visible");
                contactObserver.unobserve(contactSection);
            }
        });
    }, {
        threshold: 0.2
    });

    contactObserver.observe(contactSection);
}
