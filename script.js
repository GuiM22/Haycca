/* ==========================================
   MENU MOBILE (Corrigido para id="menuToggle")
========================================== */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("menu");

if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
        nav.classList.toggle("active");
        menuToggle.classList.toggle("active");
    });
}

/* ==========================================
   FECHAR MENU AO CLICAR NO LINK
========================================== */

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", () => {
        if (nav) nav.classList.remove("active");
        if (menuToggle) menuToggle.classList.remove("active");
    });
});

/* ==========================================
   EFEITO HEADER SCROLLED
========================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (header) {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }
});

/* ==========================================
   SCROLL SUAVE
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId !== "#" && targetId !== "") {
            e.preventDefault();
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: "smooth"
                });
            }
        }
    });
});

/* ==========================================
   ANIMAÇÕES AO APARECER NA TELA (Scroll Reveal)
========================================== */

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

// Atualizado para incluir as classes usadas no seu HTML
document.querySelectorAll(".card, .vantagem, .reveal, .service-card, .why-text, .why-image, .contact-box")
    .forEach(el => {
        observer.observe(el);
    });

/* ==========================================
   BOTÃO VOLTAR AO TOPO (Corrigido id="topButton")
========================================== */

const topButton = document.getElementById("topButton");

if (topButton) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* ==========================================
   PARTÍCULAS COM LINHAS CONECTADAS
========================================== */

const canvas = document.getElementById("particles");

if (canvas) {
    const ctx = canvas.getContext("2d");

    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();

    let particles = [];

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = 2;
            this.speedX = (Math.random() - 0.5) * 0.7;
            this.speedY = (Math.random() - 0.5) * 0.7;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = "#38bdf8";
            ctx.fill();
        }
    }

    function createParticles() {
        particles = [];
        // Menos partículas no celular para garantir boa performance
        let amount = window.innerWidth < 768 ? 35 : 80;
        for (let i = 0; i < amount; i++) {
            particles.push(new Particle());
        }
    }

    createParticles();

    window.addEventListener("resize", () => {
        setCanvasSize();
        createParticles();
    });

    function connect() {
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                let distance = Math.sqrt(
                    Math.pow(particles[a].x - particles[b].x, 2) +
                    Math.pow(particles[a].y - particles[b].y, 2)
                );

                if (distance < 110) {
                    ctx.beginPath();
                    ctx.strokeStyle = "rgba(56, 189, 248, 0.15)";
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connect();
        requestAnimationFrame(animate);
    }

    animate();
}

/* ==========================================
   ANO AUTOMÁTICO NO FOOTER
========================================== */

const year = document.querySelector("#year");
if (year) {
    year.textContent = new Date().getFullYear();
}