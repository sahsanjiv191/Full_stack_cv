/**
 * =============================================
 * SANJEEV KUMAR SAH - CV WEBSITE
 * Interactive Features & Animations
 * =============================================
 */

// =============================================
// 1. SCROLL TO TOP FUNCTIONALITY
// =============================================

// Get the scroll-to-top button element
const scrollTopBtn = document.getElementById('scrollTop');

// Show/hide scroll-to-top button based on scroll position
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

/**
 * Smoothly scrolls the page back to the top
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// =============================================
// 2. DOWNLOAD/PRINT FUNCTIONALITY
// =============================================

/**
 * Triggers the browser's print dialog
 * This allows users to save the CV as PDF
 */
function downloadCV() {
    window.print();
}

// =============================================
// 3. SMOOTH SCROLL FOR ANCHOR LINKS
// =============================================

// Add smooth scrolling to all anchor links (if any are added)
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

// =============================================
// 4. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS
// =============================================

// Select all section elements
const sections = document.querySelectorAll('.section');

// Observer options
const observerOptions = {
    threshold: 0.1, // Trigger when 10% of the element is visible
    rootMargin: '0px 0px -50px 0px' // Offset for better timing
};

// Create intersection observer for fade-in animations
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Add animation when section becomes visible
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
sections.forEach(section => {
    sectionObserver.observe(section);
});

// =============================================
// 5. SKILL ITEM HOVER EFFECTS
// =============================================

// Get all skill items
const skillItems = document.querySelectorAll('.skill-item');

// Add enhanced hover effects to skill items
skillItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'translateX(5px) scale(1.02)';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'translateX(0) scale(1)';
    });
});

// =============================================
// 6. ACHIEVEMENT CARD INTERACTIONS
// =============================================

// Get all achievement cards
const achievementCards = document.querySelectorAll('.achievement-card');

// Add click event to achievement cards for mobile interaction
achievementCards.forEach(card => {
    card.addEventListener('click', function() {
        // Toggle a subtle scale effect on click (useful for mobile)
        this.style.transform = this.style.transform === 'scale(0.98)' 
            ? 'scale(1)' 
            : 'scale(0.98)';
        
        // Reset after a short delay
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// =============================================
// 7. KEYBOARD NAVIGATION SUPPORT
// =============================================

// Add keyboard support for scroll-to-top button
scrollTopBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        scrollToTop();
    }
});

// Add keyboard support for action buttons
const actionButtons = document.querySelectorAll('.btn');
actionButtons.forEach(btn => {
    btn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
        }
    });
});

// =============================================
// 8. PAGE LOAD ANIMATIONS
// =============================================

// Ensure smooth loading experience
window.addEventListener('load', () => {
    // Add a small delay before starting animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// =============================================
// 9. PRINT EVENT LISTENERS
// =============================================

// Prepare page before printing
window.addEventListener('beforeprint', () => {
    console.log('Preparing to print CV...');
    // You can add any pre-print preparations here
});

// Clean up after printing
window.addEventListener('afterprint', () => {
    console.log('Print dialog closed');
    // You can add any post-print cleanup here
});

// =============================================
// 10. RESPONSIVE BEHAVIOR
// =============================================

// Track viewport width changes
let currentWidth = window.innerWidth;

window.addEventListener('resize', () => {
    const newWidth = window.innerWidth;
    
    // Only run on significant width changes (avoid constant firing)
    if (Math.abs(newWidth - currentWidth) > 50) {
        currentWidth = newWidth;
        
        // Adjust layout-specific behaviors on resize
        if (currentWidth <= 768) {
            console.log('Switched to mobile view');
        } else {
            console.log('Switched to desktop view');
        }
    }
});

// =============================================
// 11. CONSOLE GREETING
// =============================================

// Fun console message for developers
console.log('%c👋 Hello! Thanks for checking out my CV!', 
    'color: #667eea; font-size: 18px; font-weight: bold; padding: 10px;');
console.log('%cSanjeev Kumar Sah', 
    'color: #764ba2; font-size: 16px; font-weight: bold;');
console.log('%cTeam Leader | Computer Science Engineer', 
    'color: #666; font-size: 14px;');
console.log('%c📧 sahsanjiv937@gmail.com | 📞 +977 9814893674', 
    'color: #888; font-size: 12px;');

// =============================================
// 12. PERFORMANCE OPTIMIZATION
// =============================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Apply debouncing to scroll event (optional optimization)
const debouncedScroll = debounce(() => {
    // Any additional scroll-based logic can go here
}, 100);

window.addEventListener('scroll', debouncedScroll);

// =============================================
// 13. ACCESSIBILITY ENHANCEMENTS
// =============================================

// Add ARIA labels dynamically if needed
scrollTopBtn.setAttribute('aria-label', 'Scroll to top of page');
actionButtons.forEach((btn, index) => {
    if (index === 0) {
        btn.setAttribute('aria-label', 'Print CV');
    } else if (index === 1) {
        btn.setAttribute('aria-label', 'Download CV as PDF');
    }
});

// =============================================
// 14. ERROR HANDLING
// =============================================

// Global error handler
window.addEventListener('error', (e) => {
    console.error('An error occurred:', e.error);
    // Silently handle errors without disrupting user experience
});

// =============================================
// 15. FEATURE DETECTION
// =============================================

// Check if browser supports Intersection Observer
if (!('IntersectionObserver' in window)) {
    console.warn('Intersection Observer not supported. Falling back to immediate display.');
    // Show all sections immediately if Intersection Observer is not supported
    sections.forEach(section => {
        section.style.opacity = '1';
        section.style.transform = 'translateY(0)';
    });
}

// Check if browser supports smooth scrolling
if (!('scrollBehavior' in document.documentElement.style)) {
    console.warn('Smooth scrolling not supported.');
    // Fallback: instant scroll
    window.scrollTo = function(options) {
        window.scrollTop = options.top || 0;
    };
}

// =============================================
// END OF SCRIPT
// =============================================

console.log('%c✅ CV Website Loaded Successfully!', 
    'color: #4CAF50; font-size: 14px; font-weight: bold;');