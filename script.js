// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================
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

// ============================================
// CATEGORY TABS FUNCTIONALITY
// ============================================
const categoryTabs = document.querySelectorAll('.tab-btn');

categoryTabs.forEach(tab => {
    tab.addEventListener('click', function() {
        // Remove active class from all tabs
        categoryTabs.forEach(t => t.classList.remove('active'));
        
        // Add active class to clicked tab
        this.classList.add('active');
        
        // Here you would typically filter products based on category
        console.log('Selected category:', this.textContent);
    });
});

// ============================================
// COLOR SELECTOR FOR PRODUCTS
// ============================================
const colorOptions = document.querySelectorAll('.color');

colorOptions.forEach(color => {
    color.addEventListener('click', function() {
        // Get parent color-options container
        const parent = this.parentElement;
        
        // Remove active class from siblings
        parent.querySelectorAll('.color').forEach(c => c.classList.remove('active'));
        
        // Add active class to clicked color
        this.classList.add('active');
    });
});

// ============================================
// WISHLIST FUNCTIONALITY
// ============================================
const wishlistButtons = document.querySelectorAll('.icon-btn .fa-heart');

wishlistButtons.forEach(button => {
    button.parentElement.addEventListener('click', function(e) {
        e.stopPropagation();
        
        if (button.classList.contains('far')) {
            button.classList.remove('far');
            button.classList.add('fas');
            this.style.color = '#d4af37';
        } else {
            button.classList.remove('fas');
            button.classList.add('far');
            this.style.color = '#1a1a1a';
        }
    });
});

// ============================================
// PRODUCT CARD HOVER EFFECTS
// ============================================
const productCards = document.querySelectorAll('.product-card');

productCards.forEach(card => {
    const img = card.querySelector('img');
    
    card.addEventListener('mouseenter', function() {
        if (img) {
            img.style.transform = 'scale(1.05)';
            img.style.transition = 'transform 0.5s ease';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (img) {
            img.style.transform = 'scale(1)';
        }
    });
});

// ============================================
// SEARCH BAR FUNCTIONALITY
// ============================================
const searchInput = document.querySelector('.search-bar input');
const searchButton = document.querySelector('.search-bar button');

if (searchButton) {
    searchButton.addEventListener('click', function() {
        const query = searchInput.value.trim();
        if (query) {
            console.log('Searching for:', query);
            // Here you would implement actual search functionality
        }
    });
}

if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = this.value.trim();
            if (query) {
                console.log('Searching for:', query);
                // Here you would implement actual search functionality
            }
        }
    });
}

// ============================================
// HEADER SCROLL EFFECT
// ============================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// ============================================
// BUTTON HOVER EFFECTS
// ============================================
const buttons = document.querySelectorAll('button[class*="btn-"]');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
    
    button.addEventListener('mousedown', function() {
        this.style.transform = 'translateY(0)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = 'translateY(-2px)';
    });
});

// ============================================
// LAZY LOADING IMAGES
// ============================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // Fade in effect
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';
                
                // Trigger reflow
                img.offsetHeight;
                
                img.style.opacity = '1';
                
                observer.unobserve(img);
            }
        });
    });
    
    // Observe all images
    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// PARALLAX SCROLL EFFECT
// ============================================
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    
    // Hero section parallax
    const heroImages = document.querySelectorAll('.hero img');
    heroImages.forEach(img => {
        const speed = 0.5;
        img.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ============================================
// MOBILE MENU TOGGLE
// ============================================
function createMobileMenu() {
    if (window.innerWidth <= 768) {
        const nav = document.querySelector('.main-nav');
        
        if (nav && !document.querySelector('.mobile-menu-toggle')) {
            const toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '<i class="fas fa-bars"></i>';
            toggle.style.cssText = `
                position: fixed;
                top: 20px;
                left: 20px;
                z-index: 1000;
                background: #2f5f52;
                color: white;
                padding: 12px 15px;
                border: none;
                border-radius: 5px;
                font-size: 18px;
                cursor: pointer;
            `;
            
            document.body.appendChild(toggle);
            
            toggle.addEventListener('click', function() {
                nav.classList.toggle('mobile-menu-open');
                
                if (nav.classList.contains('mobile-menu-open')) {
                    nav.style.cssText = `
                        position: fixed;
                        top: 0;
                        left: 0;
                        width: 250px;
                        height: 100vh;
                        background: #2f5f52;
                        flex-direction: column;
                        padding: 80px 20px 20px;
                        z-index: 999;
                        transform: translateX(0);
                        transition: transform 0.3s ease;
                    `;
                    
                    nav.querySelectorAll('a').forEach(a => {
                        a.style.color = 'white';
                    });
                } else {
                    nav.style.transform = 'translateX(-100%)';
                }
            });
        }
    }
}

// ============================================
// ANIMATION ON SCROLL
// ============================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.product-card, .gift-card, .testimonial-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Initialize animation styles
document.querySelectorAll('.product-card, .gift-card, .testimonial-card').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// ============================================
// TESTIMONIAL CARD HOVER EFFECT
// ============================================
const testimonialCards = document.querySelectorAll('.testimonial-card');

testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
        this.style.transition = 'transform 0.3s ease';
        this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});

// ============================================
// GIFT CARD HOVER EFFECT
// ============================================
const giftCards = document.querySelectorAll('.gift-card');

giftCards.forEach(card => {
    const img = card.querySelector('img');
    
    card.addEventListener('mouseenter', function() {
        if (img) {
            img.style.transform = 'scale(1.05)';
            img.style.transition = 'transform 0.5s ease';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (img) {
            img.style.transform = 'scale(1)';
        }
    });
});

// ============================================
// NAVIGATION LINK ACTIVE STATE
// ============================================
const navLinks = document.querySelectorAll('.main-nav a');

navLinks.forEach(link => {
    link.addEventListener('click', function() {
        navLinks.forEach(l => l.style.fontWeight = '500');
        this.style.fontWeight = '700';
    });
});

// ============================================
// BANNER IMAGE PARALLAX
// ============================================
const bannerCards = document.querySelectorAll('.banner-card');

window.addEventListener('scroll', function() {
    bannerCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const img = card.querySelector('img');
            if (img) {
                const scrollPercent = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
                img.style.transform = `translateY(${scrollPercent * 50}px)`;
            }
        }
    });
});

// ============================================
// INITIALIZE ON LOAD
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('Kilangi Jewellery - Website Loaded');
    
    // Check for mobile menu
    createMobileMenu();
    
    // Trigger initial animations
    animateOnScroll();
    
    // Add smooth transitions to all interactive elements
    const interactiveElements = document.querySelectorAll('button, a, .product-card, .tab-btn');
    interactiveElements.forEach(element => {
        element.style.transition = 'all 0.3s ease';
    });
});

// ============================================
// RESIZE HANDLER
// ============================================
window.addEventListener('resize', function() {
    createMobileMenu();
});

