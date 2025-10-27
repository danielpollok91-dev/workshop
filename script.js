// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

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
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
    }
});

// Custom Design Tool Functionality
const colorOptions = document.querySelectorAll('.color-option');
const patternOptions = document.querySelectorAll('.pattern-option');
const customGraphic = document.getElementById('custom-graphic');

let selectedColor = '#ff0080';
let selectedPattern = 'geometric';

// Color selection
colorOptions.forEach(option => {
    option.addEventListener('click', () => {
        // Remove active class from all options
        colorOptions.forEach(opt => opt.classList.remove('active'));
        // Add active class to clicked option
        option.classList.add('active');
        // Update selected color
        selectedColor = option.dataset.color;
        updateCustomGraphic();
    });
});

// Pattern selection
patternOptions.forEach(option => {
    option.addEventListener('click', () => {
        // Remove active class from all options
        patternOptions.forEach(opt => opt.classList.remove('active'));
        // Add active class to clicked option
        option.classList.add('active');
        // Update selected pattern
        selectedPattern = option.dataset.pattern;
        updateCustomGraphic();
    });
});

// Update custom graphic based on selections
function updateCustomGraphic() {
    let gradient = '';
    
    switch(selectedPattern) {
        case 'geometric':
            gradient = `linear-gradient(45deg, ${selectedColor}, ${adjustBrightness(selectedColor, 20)}, ${adjustBrightness(selectedColor, -20)})`;
            break;
        case 'abstract':
            gradient = `linear-gradient(135deg, ${selectedColor}, ${adjustBrightness(selectedColor, 30)}, ${adjustBrightness(selectedColor, -30)}, ${adjustBrightness(selectedColor, 10)})`;
            break;
        case 'tribal':
            gradient = `linear-gradient(90deg, ${selectedColor}, ${adjustBrightness(selectedColor, -40)}, ${selectedColor}, ${adjustBrightness(selectedColor, 20)})`;
            break;
        case 'minimalist':
            gradient = `linear-gradient(180deg, ${selectedColor}, ${adjustBrightness(selectedColor, 40)})`;
            break;
        default:
            gradient = `linear-gradient(45deg, ${selectedColor}, ${adjustBrightness(selectedColor, 20)})`;
    }
    
    customGraphic.style.background = gradient;
}

// Helper function to adjust color brightness
function adjustBrightness(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255))
        .toString(16).slice(1);
}

// Initialize with default selections
colorOptions[0].classList.add('active');
patternOptions[0].classList.add('active');
updateCustomGraphic();

// Add to cart functionality
const addToCartButtons = document.querySelectorAll('.btn-primary');
addToCartButtons.forEach(button => {
    if (button.textContent.includes('Add to Cart')) {
        button.addEventListener('click', () => {
            // Add animation effect
            button.style.transform = 'scale(0.95)';
            button.textContent = 'Added to Cart!';
            button.style.background = 'linear-gradient(45deg, #00ff80, #00cc66)';
            
            setTimeout(() => {
                button.style.transform = 'scale(1)';
                button.textContent = 'Add to Cart - $89.99';
                button.style.background = 'linear-gradient(45deg, #ff0080, #8000ff)';
            }, 2000);
        });
    }
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
    
    // Simple validation
    if (!name || !email || !message) {
        alert('Please fill in all fields');
        return;
    }
    
    // Simulate form submission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    setTimeout(() => {
        submitButton.textContent = 'Message Sent!';
        submitButton.style.background = 'linear-gradient(45deg, #00ff80, #00cc66)';
        
        // Reset form
        contactForm.reset();
        
        setTimeout(() => {
            submitButton.textContent = originalText;
            submitButton.style.background = 'linear-gradient(45deg, #ff0080, #8000ff)';
            submitButton.disabled = false;
        }, 3000);
    }, 2000);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .gallery-item, .stat').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    const skateboard = document.querySelector('.skateboard');
    
    if (hero && skateboard) {
        const rate = scrolled * -0.5;
        skateboard.style.transform = `rotate(-15deg) translateY(${rate}px)`;
    }
});

// Add hover effects to gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        const skateboardCard = item.querySelector('.skateboard-card');
        skateboardCard.style.transform = 'scale(1.05)';
    });
    
    item.addEventListener('mouseleave', () => {
        const skateboardCard = item.querySelector('.skateboard-card');
        skateboardCard.style.transform = 'scale(1)';
    });
});

// Add click effects to buttons
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('mousedown', () => {
        button.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('mouseup', () => {
        button.style.transform = 'scale(1)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.transform = 'scale(1)';
    });
});

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // Add random floating particles in hero section
    createFloatingParticles();
});

// Create floating particles effect
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = `hsl(${Math.random() * 360}, 100%, 50%)`;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.opacity = '0.6';
        particle.style.animation = `float ${3 + Math.random() * 4}s ease-in-out infinite`;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 2 + 's';
        
        hero.appendChild(particle);
    }
}

// Add CSS for floating particles animation
const style = document.createElement('style');
style.textContent = `
    @keyframes float {
        0%, 100% { 
            transform: translateY(0px) translateX(0px) rotate(0deg);
            opacity: 0.6;
        }
        25% { 
            transform: translateY(-20px) translateX(10px) rotate(90deg);
            opacity: 0.8;
        }
        50% { 
            transform: translateY(-40px) translateX(-10px) rotate(180deg);
            opacity: 0.4;
        }
        75% { 
            transform: translateY(-20px) translateX(5px) rotate(270deg);
            opacity: 0.8;
        }
    }
`;
document.head.appendChild(style);
