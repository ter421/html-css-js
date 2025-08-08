/* ========================================
   CUSTOM JAVASCRIPT FOR PORTFOLIO WEBSITE
   ======================================== */

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio website loaded successfully!');
    
    // Initialize all functionality
    initializePortfolio();
    initializeContactForm();
    initializeNavigation();
    initializeAnimations();
    initializeFormValidation();
    
    console.log('All interactive features are ready:');
    console.log('- Navigation with smooth scrolling ✓');
    console.log('- Portfolio background color change ✓');
    console.log('- Contact form with validation ✓');
    console.log('- Modal functionality ✓');
    console.log('- Responsive design ✓');
});

/* ========================================
   PORTFOLIO SECTION FUNCTIONS
   ======================================== */

/**
 * Changes the background color of the portfolio section
 * Called when a project title is clicked
 * @param {string} colorClass - The CSS class name for the background color
 */
function changeBackgroundColor(colorClass) {
    const portfolioSection = document.getElementById('portfolio');
    
    if (!portfolioSection) {
        console.error('Portfolio section not found!');
        return;
    }
    
    // Remove any existing background color classes
    portfolioSection.classList.remove('bg-color-1', 'bg-color-2', 'bg-color-3');
    
    // Add the new background color class
    portfolioSection.classList.add(colorClass);
    
    // Add a subtle animation effect
    portfolioSection.style.transform = 'scale(1.01)';
    
    // Reset the scale after animation
    setTimeout(() => {
        portfolioSection.style.transform = 'scale(1)';
    }, 200);
    
    // Log the color change for debugging
    console.log(`Portfolio background changed to: ${colorClass}`);
}

/**
 * Initialize portfolio-related functionality
 */
function initializePortfolio() {
    // Add click event listeners to all project titles
    const projectTitles = document.querySelectorAll('.project-title');
    
    projectTitles.forEach((title, index) => {
        title.addEventListener('click', function() {
            // Add a visual feedback when clicked
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    console.log('Portfolio functionality initialized');
}

/* ========================================
   CONTACT FORM FUNCTIONS
   ======================================== */

/**
 * Initialize contact form functionality
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (!contactForm) {
        console.error('Contact form not found!');
        return;
    }
    
    // Add form submission event listener
    contactForm.addEventListener('submit', handleFormSubmission);
    
    console.log('Contact form initialized');
}

/**
 * Handle contact form submission
 * @param {Event} e - The form submission event
 */
function handleFormSubmission(e) {
    e.preventDefault(); // Prevent the default form submission
    
    // Get form data
    const formData = new FormData(e.target);
    const formDataObj = {
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        subject: formData.get('subject'),
        message: formData.get('message'),
        newsletter: formData.get('newsletter')
    };
    
    // Validate form data
    if (!validateFormData(formDataObj)) {
        alert('Please fill in all required fields correctly.');
        return;
    }
    
    // Create a personalized alert message
    let alertMessage = `Thank you for your message, ${formDataObj.firstName} ${formDataObj.lastName}!\n\n`;
    alertMessage += `I've received your ${formDataObj.subject} inquiry and will get back to you at ${formDataObj.email} soon.\n\n`;
    alertMessage += `Your message: "${formDataObj.message.substring(0, 50)}${formDataObj.message.length > 50 ? '...' : ''}"\n\n`;
    
    if (formDataObj.newsletter) {
        alertMessage += `You've also been subscribed to my newsletter. Thanks!`;
    } else {
        alertMessage += `Feel free to subscribe to my newsletter for updates!`;
    }
    
    // Display the alert
    alert(alertMessage);
    
    // Provide visual feedback
    showFormSuccessState(e.target);
    
    // Reset the form after a delay
    setTimeout(() => {
        e.target.reset();
        resetFormValidationStates();
    }, 2000);
    
    console.log('Form submitted successfully:', formDataObj);
}

/**
 * Validate form data
 * @param {Object} formData - The form data object
 * @returns {boolean} - True if valid, false otherwise
 */
function validateFormData(formData) {
    // Check required fields
    if (!formData.firstName || !formData.lastName || !formData.email || 
        !formData.subject || !formData.message) {
        return false;
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        return false;
    }
    
    return true;
}

/**
 * Show form success state
 * @param {HTMLFormElement} form - The form element
 */
function showFormSuccessState(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalHTML = submitBtn.innerHTML;
    
    // Change button to success state
    submitBtn.innerHTML = '<i class="bi bi-check-circle"></i> Message Sent!';
    submitBtn.classList.remove('btn-primary');
    submitBtn.classList.add('btn-success');
    submitBtn.disabled = true;
    
    // Reset button after 3 seconds
    setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.classList.remove('btn-success');
        submitBtn.classList.add('btn-primary');
        submitBtn.disabled = false;
    }, 3000);
}

/**
 * Reset form validation states
 */
function resetFormValidationStates() {
    const formControls = document.querySelectorAll('.form-control, .form-select');
    formControls.forEach(control => {
        control.classList.remove('is-valid', 'is-invalid');
    });
}

/* ========================================
   NAVIGATION FUNCTIONS
   ======================================== */

/**
 * Initialize navigation functionality
 */
function initializeNavigation() {
    // Smooth scrolling for navigation links
    initializeSmoothScrolling();
    
    // Navbar scroll effect
    initializeNavbarScrollEffect();
    
    console.log('Navigation initialized');
}

/**
 * Initialize smooth scrolling for anchor links
 */
function initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Close mobile menu if open
                const navbarCollapse = document.querySelector('.navbar-collapse');
                if (navbarCollapse.classList.contains('show')) {
                    const navbarToggler = document.querySelector('.navbar-toggler');
                    navbarToggler.click();
                }
            }
        });
    });
}

/**
 * Initialize navbar scroll effect
 */
function initializeNavbarScrollEffect() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = 'white';
            navbar.style.backdropFilter = 'none';
        }
    });
}

/* ========================================
   ANIMATION FUNCTIONS
   ======================================== */

/**
 * Initialize page animations
 */
function initializeAnimations() {
    // Initialize loading animations for project cards
    initializeCardLoadingAnimations();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    console.log('Animations initialized');
}

/**
 * Initialize loading animation for project cards
 */
function initializeCardLoadingAnimations() {
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach((card, index) => {
        // Set initial state
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        
        // Animate in with delay
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 200 + 500); // Start after 500ms, then 200ms between each
    });
}

/**
 * Initialize scroll-based animations
 */
function initializeScrollAnimations() {
    // Create intersection observer for elements that should animate on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements that should animate
    const animatableElements = document.querySelectorAll('.section-title, .contact-section .container');
    animatableElements.forEach(el => observer.observe(el));
}

/* ========================================
   FORM VALIDATION FUNCTIONS
   ======================================== */

/**
 * Initialize form validation
 */
function initializeFormValidation() {
    const formInputs = document.querySelectorAll('.form-control, .form-select');
    
    formInputs.forEach(input => {
        // Validate on blur (when user leaves field)
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        // Remove invalid state when user starts typing
        input.addEventListener('input', function() {
            if (this.classList.contains('is-invalid')) {
                validateField(this);
            }
        });
    });
    
    console.log('Form validation initialized');
}

/**
 * Validate individual form field
 * @param {HTMLInputElement} field - The form field to validate
 */
function validateField(field) {
    const isValid = field.checkValidity();
    
    // Remove existing classes
    field.classList.remove('is-valid', 'is-invalid');
    
    // Add appropriate class based on validation
    if (field.value.trim() !== '') {
        if (isValid) {
            field.classList.add('is-valid');
        } else {
            field.classList.add('is-invalid');
        }
    }
}

/* ========================================
   UTILITY FUNCTIONS
   ======================================== */

/**
 * Debounce function to limit function calls
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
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

/**
 * Throttle function to limit function calls
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, limit) {
    let lastFunc;
    let lastRan;
    return function() {
        if (!lastRan) {
            func.apply(this, arguments);
            lastRan = Date.now();
        } else {
            clearTimeout(lastFunc);
            lastFunc = setTimeout(function() {
                if ((Date.now() - lastRan) >= limit) {
                    func.apply(this, arguments);
                    lastRan = Date.now();
                }
            }, limit - (Date.now() - lastRan));
        }
    }
}

/* ========================================
   ERROR HANDLING
   ======================================== */

/**
 * Global error handler
 */
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    console.error('Error occurred in:', e.filename, 'at line:', e.lineno);
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    e.preventDefault();
});

/* ========================================
   PERFORMANCE MONITORING
   ======================================== */

/**
 * Monitor page load performance
 */
window.addEventListener('load', function() {
    // Use Performance API if available
    if ('performance' in window) {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
        
        // Log navigation timing if available
        if (performance.getEntriesByType) {
            const navigation = performance.getEntriesByType('navigation')[0];
            if (navigation) {
                console.log('Navigation timing:', {
                    'DNS Lookup': `${(navigation.domainLookupEnd - navigation.domainLookupStart).toFixed(2)}ms`,
                    'TCP Connection': `${(navigation.connectEnd - navigation.connectStart).toFixed(2)}ms`,
                    'Request/Response': `${(navigation.responseEnd - navigation.requestStart).toFixed(2)}ms`,
                    'DOM Processing': `${(navigation.domComplete - navigation.domLoading).toFixed(2)}ms`
                });
            }
        }
    }
});

/* ========================================
   ACCESSIBILITY FEATURES
   ======================================== */

/**
 * Initialize accessibility features
 */
function initializeAccessibilityFeatures() {
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Enable keyboard navigation for project titles
        if (e.target.classList.contains('project-title') && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            e.target.click();
        }
        
        // Close modals with Escape key
        if (e.key === 'Escape') {
            const openModal = document.querySelector('.modal.show');
            if (openModal) {
                const closeButton = openModal.querySelector('.btn-close');
                if (closeButton) closeButton.click();
            }
        }
    });
    
    // Add focus indicators for keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Initialize accessibility features when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeAccessibilityFeatures);