// ========================================
// 1. MOBILE HAMBURGER NAVIGATION
// ========================================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ========================================
// 2. MULTI-THEME SWITCHER + LIGHT/DARK MODE
// ========================================
const themeSelect = document.getElementById('theme-select');
const themeToggle = document.getElementById('theme-toggle');
const logoBadge = document.getElementById('logo-badge');

const themeIcons = {
    batman: '🦇',
    barca: '⚽',
    chai: '☕',
    cyber: '⚡',
    spiderman: '🕷️',
    ironman: '🤖',
    slate: '🌿'
};

function applyTheme(selectedTheme) {
    document.body.classList.remove('theme-batman', 'theme-barca', 'theme-chai', 'theme-cyber', 'theme-spiderman', 'theme-ironman', 'theme-slate');
    if (selectedTheme && selectedTheme !== 'batman') {
        document.body.classList.add(`theme-${selectedTheme}`);
    }
    if (logoBadge) {
        logoBadge.textContent = themeIcons[selectedTheme] || '🦇';
    }
    localStorage.setItem('portfolioTheme', selectedTheme);
}

if (themeSelect) {
    const savedTheme = localStorage.getItem('portfolioTheme') || 'batman';
    themeSelect.value = savedTheme;
    applyTheme(savedTheme);

    themeSelect.addEventListener('change', (e) => {
        applyTheme(e.target.value);
    });
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
        themeToggle.textContent = '🌙';
    } else {
        themeToggle.textContent = '☀️';
    }
});

// ========================================
// 3. TYPING ANIMATION IN HERO SECTION
// ========================================
const typingText = document.getElementById('typing-text');
const phrases = [
    'BCA 1st-Year Student',
    'Aspiring Full Stack Developer',
    'Python & Web Enthusiast',
    'Problem Solver'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 60 : 110;

    if (!isDeleting && charIndex === currentPhrase.length) {
        speed = 1500; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}
typeEffect();

// ========================================
// 4. SCROLL REVEAL & ACTIVE NAV HIGHLIGHT
// ========================================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');
const revealElements = document.querySelectorAll('.reveal');
const backToTopBtn = document.getElementById('back-to-top');

function handleScroll() {
    const scrollPos = window.scrollY;

    // Show/hide Back to Top button
    backToTopBtn.style.display = scrollPos > 350 ? 'block' : 'none';

    // Active Navigation Highlight
    sections.forEach(section => {
        const top = section.offsetTop - 120;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
            navItems.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Reveal animations
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < window.innerHeight - 60) {
            el.classList.add('visible');
        }
    });
}

window.addEventListener('scroll', handleScroll);
handleScroll(); // Run once on page load

// Back to Top click action
backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========================================
// 5. EDITABLE SKILLS (Remove unlearned skills)
// ========================================
document.querySelectorAll('.remove-skill').forEach(button => {
    button.addEventListener('click', () => {
        button.parentElement.remove();
    });
});

// ========================================
// 6. ACHIEVEMENTS CATEGORY FILTER
// ========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const achievementCards = document.querySelectorAll('.achievement-card');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        achievementCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// ========================================
// 7. CERTIFICATE / PROOF MODAL PREVIEW
// ========================================
const modal = document.getElementById('proof-modal');
const modalTitle = document.getElementById('modal-title');
const closeModal = document.getElementById('close-modal');

document.querySelectorAll('.view-proof-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        modalTitle.textContent = btn.getAttribute('data-title');
        modal.style.display = 'flex';
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// ========================================
// 8. DOWNLOAD RESUME PLACEHOLDER ALERT
// ========================================
document.getElementById('download-resume-btn').addEventListener('click', (e) => {
    e.preventDefault();
    alert('Resume placeholder! Replace the href in index.html with your actual PDF resume path (e.g., resume.pdf).');
});

// ========================================
// 9. CONTACT FORM VALIDATION (No fake backend)
// ========================================
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
        formFeedback.style.color = '#FF7A30';
        formFeedback.textContent = 'Please fill in all fields before validating.';
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        formFeedback.style.color = '#FF7A30';
        formFeedback.textContent = 'Please enter a valid email address.';
        return;
    }

    formFeedback.style.color = '#4ADE80';
    formFeedback.textContent = 'Validation successful! (Note: Connect a backend or Formspree later to actually send emails.)';
    contactForm.reset();
});
