// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Enhanced scroll animations with parallax effect
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Add staggered animation for project cards
            if (entry.target.classList.contains('project-card')) {
                const cards = document.querySelectorAll('.project-card');
                cards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.animationDelay = `${index * 0.2}s`;
                    }, 100);
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

// Add fade-in class to elements and observe them
window.addEventListener('DOMContentLoaded', () => {
    const elementsToAnimate = document.querySelectorAll('.section-header, .about-content, .skill-category, .project-card, .contact-content');
    
    elementsToAnimate.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
    
    // Initialize typewriter effect
    initTypewriter();
    
    // Initialize project card click events
    initProjectCardClicks();
    
    // Initialize creative mouse effect
    initCreativeMouseEffect();
});

// Word-by-word typewriter effect for .typewriter .word spans
function initTypewriter() {
    const typewriter = document.querySelector('.typewriter');
    if (!typewriter) return;
    
    const words = typewriter.querySelectorAll('.word');
    let currentWordIndex = 0;
    
    function typeWord() {
        if (currentWordIndex < words.length) {
            const word = words[currentWordIndex];
            const text = word.getAttribute('data-text');
            
            word.style.opacity = '1';
            word.style.transform = 'translateY(0)';
            word.textContent = text;
            
            currentWordIndex++;
            setTimeout(typeWord, 500);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWord, 1000);
}

// Project card click functionality
function initProjectCardClicks() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't trigger if clicking on the link directly
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }
            
            // Find the link within the card and click it
            const link = card.querySelector('a');
            if (link) {
                link.click();
            }
        });
    });
}

// Simple form submission handling
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelector('input[placeholder="Subject"]').value;
        const message = contactForm.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        // Simulate form submission
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Message sent successfully! I\'ll get back to you soon.');
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 2000);
    });
}

// Creative mouse effect
function initCreativeMouseEffect() {
    // Create cursor elements
    const cursorDot = document.createElement('div');
    const cursorRing = document.createElement('div');
    const cursorParticles = document.createElement('div');
    
    cursorDot.className = 'cursor-dot';
    cursorRing.className = 'cursor-ring';
    cursorParticles.className = 'cursor-particles';
    
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorRing);
    document.body.appendChild(cursorParticles);
    
    let mouseX = 0;
    let mouseY = 0;
    let isMoving = false;
    
    // Mouse move event
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        isMoving = true;
        
        // Update dot position (instant)
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
        
        // Update ring position with delay
        setTimeout(() => {
            cursorRing.style.left = mouseX + 'px';
            cursorRing.style.top = mouseY + 'px';
        }, 50);
        
        // Create particle trail
        if (isMoving) {
            createParticle(mouseX, mouseY);
        }
    });
    
    // Create particle trail
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        cursorParticles.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
    
    // Interactive elements effects
    const interactiveElements = document.querySelectorAll('a, button, .btn, .nav-link, .project-card, .social-link, .tag, input, textarea');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(2)';
            cursorRing.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorRing.style.borderColor = '#764ba2';
            cursorDot.style.background = '#764ba2';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorRing.style.borderColor = '#fff';
            cursorDot.style.background = '#667eea';
        });
    });
    
    // Hide on mobile
    if ('ontouchstart' in window || navigator.maxTouchPoints) {
        cursorDot.style.display = 'none';
        cursorRing.style.display = 'none';
        cursorParticles.style.display = 'none';
    }
}
