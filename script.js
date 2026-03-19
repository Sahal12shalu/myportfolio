
// --- NAVBAR & SCROLL PROGRESS ---
const navbar = document.getElementById('navbar');
const scrollBar = document.getElementById('scroll-bar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    // Sticky Navbar
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Scroll Progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollBar.style.width = scrolled + '%';

    // Active Nav Sync
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const navLinksContainer = document.querySelector('.nav-links');
menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('open');
    navLinksContainer.classList.toggle('active');
});
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuBtn.classList.remove('open');
        navLinksContainer.classList.remove('active');
    });
});

// --- TYPEWRITER EFFECT ---
const typingText = document.getElementById('typing-text');
const words = ['MERN Stack Developer', 'Frontend Developer', 'React Developer', 'Vibe Coder'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typeSpeed);
}

document.addEventListener('DOMContentLoaded', typeEffect);

// --- SKILLS GENERATION ---
const skills = [
    { name: 'HTML', percent: 95 },
    { name: 'CSS', percent: 90 },
    { name: 'JavaScript', percent: 85 },
    { name: 'React', percent: 90 },
    { name: 'Next.js', percent: 80 },
    { name: 'Node.js', percent: 85 },
    { name: 'Tailwind CSS', percent: 95 },
    { name: 'Bootstrap', percent: 80 },
    { name: 'Cursor', percent: 90 },
    { name: 'Antigravity', percent: 100 }
];

const skillsGrid = document.getElementById('skills-grid');

skills.forEach((skill, index) => {
    const delay = (index % 4) + 1;
    const item = document.createElement('div');
    item.className = `skill-card glass-card reveal-up`;
    item.style.setProperty('--delay', delay);
    item.innerHTML = `
        <div class="skill-header">
            <span class="skill-name">
                <i class="fas fa-check-circle" style="color: var(--accent-glow); margin-right: 5px;"></i> ${skill.name}
            </span>
            <span class="skill-pct">${skill.percent}%</span>
        </div>
        <div class="skill-bar-bg">
            <div class="skill-bar-fill" data-width="${skill.percent}%"></div>
        </div>
    `;
    skillsGrid.appendChild(item);
});

// --- INTERSECTION OBSERVER (REVEAL ANIMATIONS) ---
const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add('active');

        // Trigger skill bars animation if inside
        if (entry.target.classList.contains('skill-card')) {
            const bar = entry.target.querySelector('.skill-bar-fill');
            bar.style.width = bar.getAttribute('data-width');
        }

        observer.unobserve(entry.target);
    });
}, revealOptions);

document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    observer.observe(el);
});

// --- GLASS CARD HOVER TRACKING ---
const glassCards = document.querySelectorAll('.glass-card');
glassCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// --- CAROUSEL SCROLL ---
const track = document.getElementById('carousel-track');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const scrollAmount = window.innerWidth > 768 ? 400 : 300;

nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
});

prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
});

// --- CANVAS PARTICLES ANIMATION ---
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() * 1) - 0.5;
        this.speedY = (Math.random() * 1) - 0.5;
        // Cyan-ish color array
        const colors = ['rgba(0, 240, 255, 0.4)', 'rgba(138, 43, 226, 0.4)', 'rgba(255, 255, 255, 0.2)'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
    }
}

function initParticles() {
    particlesArray = [];
    const count = window.innerWidth > 768 ? 100 : 50;
    for (let i = 0; i < count; i++) {
        particlesArray.push(new Particle());
    }
}

function connectParticles() {
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let dx = particlesArray[a].x - particlesArray[b].x;
            let dy = particlesArray[a].y - particlesArray[b].y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 120) {
                ctx.strokeStyle = `rgba(0, 240, 255, ${0.1 - distance / 1200})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    connectParticles();
    requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
});

// --- FORM VALIDATION & SUBMISSION ---
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoader = submitBtn.querySelector('.btn-loader');

    const showError = (input) => {
        input.classList.add('error');
    };

    const removeError = (input) => {
        input.classList.remove('error');
    };

    const validateEmail = (email) => {
        return email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    };

    // Clear errors on input
    [nameInput, emailInput, messageInput].forEach(input => {
        input.addEventListener('input', () => removeError(input));
    });

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        let isValid = true;

        if (!nameInput.value.trim()) {
            showError(nameInput);
            isValid = false;
        }

        if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
            showError(emailInput);
            isValid = false;
        }

        if (!messageInput.value.trim()) {
            showError(messageInput);
            isValid = false;
        }

        if (!isValid) return;

        // Loading State
        const originalBtnText = btnText.textContent;
        btnText.textContent = 'Sending...';
        btnLoader.style.display = 'inline-block';
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.7';
        submitBtn.style.cursor = 'not-allowed';
        formStatus.className = 'form-status';
        formStatus.textContent = '';

        try {
            // Make sure to replace YOUR_SERVICE_ID and YOUR_TEMPLATE_ID with actual keys from your EmailJS dashboard
            const response = await emailjs.send(
                "service_ffkr1dl",
                "template_3iwzpr4",
                {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    message: messageInput.value.trim(),
                }
            );

            if (response.status === 200) {
                formStatus.textContent = 'Message sent successfully!';
                formStatus.classList.add('success');
                contactForm.reset();
            } else {
                formStatus.textContent = 'Oops! Something went wrong. Check your EmailJS configuration.';
                formStatus.classList.add('error');
            }
        } catch (error) {
            console.error("Email Sending Error:", error);
            formStatus.textContent = 'Failed to send message. Please ensure your EmailJS keys are correct.';
            formStatus.classList.add('error');
        } finally {
            // Revert Loading State
            btnText.textContent = originalBtnText;
            btnLoader.style.display = 'none';
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
            submitBtn.style.cursor = 'pointer';

            // Hide success message after 5 seconds
            if (formStatus.classList.contains('success')) {
                setTimeout(() => {
                    formStatus.className = 'form-status';
                }, 5000);
            }
        }
    });
}
