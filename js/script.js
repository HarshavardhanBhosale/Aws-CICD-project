// DOM Elements
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchClose = document.getElementById('searchClose');
const backToTop = document.getElementById('backToTop');
const cartBtn = document.querySelector('.cart-btn');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');

// Mobile Navigation Toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Search Functionality
searchBtn.addEventListener('click', () => {
    searchOverlay.style.display = 'flex';
    document.body.style.overflow = 'hidden';
});

searchClose.addEventListener('click', () => {
    searchOverlay.style.display = 'none';
    document.body.style.overflow = 'auto';
});

searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay) {
        searchOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.style.display = 'flex';
    } else {
        backToTop.style.display = 'none';
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Cart Sidebar
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartSidebar.style.right = '0';
    document.body.style.overflow = 'hidden';
});

cartClose.addEventListener('click', () => {
    cartSidebar.style.right = '-400px';
    document.body.style.overflow = 'auto';
});

// Close cart when clicking outside
document.addEventListener('click', (e) => {
    if (!cartSidebar.contains(e.target) && !cartBtn.contains(e.target) && window.getComputedStyle(cartSidebar).right === '0px') {
        cartSidebar.style.right = '-400px';
        document.body.style.overflow = 'auto';
    }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            navMenu.classList.remove('active');
        }
    });
});

// Add to Cart Animation
document.querySelectorAll('.btn-add-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productCard = this.closest('.product-card');
        const productTitle = productCard.querySelector('.product-title').textContent;
        const productPrice = productCard.querySelector('.current-price').textContent;
        
        // Animation
        this.innerHTML = '<i class="fas fa-check"></i> Added!';
        this.style.background = 'var(--success)';
        
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-cart-plus"></i> Add to Cart';
            this.style.background = 'var(--dark)';
        }, 2000);
        
        // Update cart count
        const cartCount = document.querySelector('.cart-count');
        let count = parseInt(cartCount.textContent);
        cartCount.textContent = count + 1;
        
        // Show notification
        showNotification(`${productTitle} added to cart!`);
    });
});

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--success);
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: var(--shadow);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        
        // In a real application, you would send this to your server
        console.log('Newsletter subscription:', email);
        
        // Show success message
        showNotification('Thanks for subscribing to TechNova!');
        this.reset();
    });
}

// Product Rating System (Example)
function initializeRatings() {
    document.querySelectorAll('.product-rating').forEach(rating => {
        const stars = rating.querySelectorAll('.fas');
        stars.forEach((star, index) => {
            star.addEventListener('mouseenter', () => {
                highlightStars(rating, index);
            });
            
            star.addEventListener('click', () => {
                setRating(rating, index);
            });
        });
        
        rating.addEventListener('mouseleave', () => {
            resetStars(rating);
        });
    });
}

function highlightStars(ratingContainer, index) {
    const stars = ratingContainer.querySelectorAll('.fas');
    stars.forEach((star, i) => {
        if (i <= index) {
            star.style.color = 'var(--secondary)';
        } else {
            star.style.color = 'var(--gray-light)';
        }
    });
}

function resetStars(ratingContainer) {
    const stars = ratingContainer.querySelectorAll('.fas');
    stars.forEach(star => {
        star.style.color = 'var(--secondary)';
    });
}

function setRating(ratingContainer, index) {
    // In a real application, you would send this rating to your server
    console.log('Rating set:', index + 1);
    showNotification(`Thanks for your ${index + 1} star rating!`);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeRatings();
    
    // Add loading animation to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// Add Intersection Observer for animations
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe elements you want to animate
document.querySelectorAll('.product-card, .feature-card, .testimonial-card').forEach(el => {
    observer.observe(el);
});