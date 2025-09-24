// Global variables
let isLoaded = false;
let skillsAnimated = false;

// Typewriter Effect
function typeWriter(text, element, speed = 150) {
    if (!element) return;
    
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Hamburger Menu Toggle
function toggleMenu() {
    const menu = document.querySelector(".menu-links");
    const icon = document.querySelector(".hamburger-icon");
    
    if (menu && icon) {
        menu.classList.toggle("open");
        icon.classList.toggle("open");
    }
}

// Smooth Scrolling Function
function smoothScrollTo(targetId) {
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = targetSection.offsetTop - navHeight;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
        return true;
    }
    return false;
}

// Button Click Handlers
function downloadCV() {
    alert('CV download functionality would be implemented here. Please provide the actual CV file URL.');
}

function scrollToContact() {
    smoothScrollTo('#contact');
}

function openGithub() {
    window.open('http://github.com/SUDHARSAN426800', '_blank');
}

function openDemo() {
    alert('Demo link functionality would be implemented here. Please provide actual project demo URLs.');
}

// Animate Skill Bars
function animateSkillBars() {
    if (skillsAnimated) return;
    
    const skillItems = document.querySelectorAll('.skill-item');
    
    skillItems.forEach((item, index) => {
        const skillLevel = item.getAttribute('data-skill');
        const skillBar = item.querySelector('.skill-bar');
        
        if (skillBar && skillLevel) {
            setTimeout(() => {
                skillBar.style.width = skillLevel + '%';
            }, index * 100);
        }
    });
    
    skillsAnimated = true;
}

// Intersection Observer for animations
function initializeObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Special handling for skills section
                if (entry.target.id === 'skills' && !skillsAnimated) {
                    setTimeout(animateSkillBars, 500);
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('fade-in-section');
        observer.observe(section);
    });

    // Observe skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.classList.add('skill-animate');
        item.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(item);
    });
}

// Active Navigation Highlighting
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link, .menu-links a');
    
    let current = '';
    const scrollPosition = window.scrollY + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Parallax Effect
function parallaxEffect() {
    const shapes = document.querySelectorAll('.floating-shape');
    const scrollTop = window.pageYOffset;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 0.1;
        const yPos = scrollTop * speed;
        shape.style.transform = `translateY(${yPos}px)`;
    });
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Scroll to top button
function addScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.classList.add('scroll-to-top');
    button.setAttribute('aria-label', 'Scroll to top');
    
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 1000;
        background: var(--color-primary);
        color: var(--color-surface);
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 18px;
    `;
    
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    document.body.appendChild(button);
    
    // Show/hide based on scroll position
    function toggleScrollButton() {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.visibility = 'visible';
            button.style.transform = 'translateY(0)';
        } else {
            button.style.opacity = '0';
            button.style.visibility = 'hidden';
            button.style.transform = 'translateY(10px)';
        }
    }
    
    window.addEventListener('scroll', throttle(toggleScrollButton, 100));
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    
    // Initialize typewriter effect
    const typewriterElement = document.getElementById('typewriter-text');
    if (typewriterElement) {
        setTimeout(() => {
            typeWriter('SUDHARSAN', typewriterElement, 120);
        }, 1000);
    }
    
    // Initialize smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId && targetId !== '#') {
                smoothScrollTo(targetId);
                
                // Close mobile menu if open
                const menu = document.querySelector(".menu-links");
                const icon = document.querySelector(".hamburger-icon");
                if (menu && icon) {
                    menu.classList.remove("open");
                    icon.classList.remove("open");
                }
            }
        });
    });
    
    // Initialize intersection observer
    initializeObserver();
    
    // Add scroll to top button
    addScrollToTopButton();
    
    // Staggered animation for hero elements
    const heroElements = document.querySelectorAll('#profile .animate-fade-in-up');
    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${0.5 + (index * 0.3)}s`;
    });
    
    // Mark as loaded
    isLoaded = true;
    document.body.classList.add('loaded');
    
    console.log('Initialization complete');
});

// Scroll event listeners
window.addEventListener('scroll', throttle(() => {
    updateActiveNav();
    if (window.innerWidth > 768) {
        parallaxEffect();
    }
}, 16));

// Resize handler
function handleResize() {
    const isMobile = window.innerWidth <= 768;
    
    // Disable animations on mobile for better performance
    if (isMobile) {
        const floatingShapes = document.querySelectorAll('.floating-shape');
        floatingShapes.forEach(shape => {
            shape.style.animation = 'none';
        });
    } else {
        const floatingShapes = document.querySelectorAll('.floating-shape');
        floatingShapes.forEach(shape => {
            shape.style.animation = '';
        });
    }
}

window.addEventListener('resize', throttle(handleResize, 250));

// Initialize resize handler
handleResize();

// Accessibility: Respect user's motion preferences
if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // Disable animations for users who prefer reduced motion
    const style = document.createElement('style');
    style.textContent = `
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    `;
    document.head.appendChild(style);
}

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
});

// Debug function
function debugPortfolio() {
    console.log('Portfolio Debug Info:');
    console.log('- Is loaded:', isLoaded);
    console.log('- Skills animated:', skillsAnimated);
    console.log('- Typewriter element:', document.getElementById('typewriter-text'));
    console.log('- Nav links count:', document.querySelectorAll('a[href^="#"]').length);
    console.log('- Sections count:', document.querySelectorAll('section[id]').length);
    console.log('- Skill items count:', document.querySelectorAll('.skill-item').length);
}

// Make functions globally available
window.toggleMenu = toggleMenu;
window.downloadCV = downloadCV;
window.scrollToContact = scrollToContact;
window.openGithub = openGithub;
window.openDemo = openDemo;
window.debugPortfolio = debugPortfolio;