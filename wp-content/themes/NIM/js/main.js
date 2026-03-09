/**
 * NUSTRA INDOTEKNIC MANDIRI
 * Main JavaScript Bundle - All scripts merged
 * 
 * Modules:
 *  1. Utilities & Core
 *  2. Navigation
 *  3. WhatsApp Widget
 *  4. Animations
 *  5. Image Modal
 *  6. Lucide Icons
 *  7. Contact Form
 *  8. Blog
 *  9. Gallery
 * 10. Portfolio
 * 11. Product Catalog
 * 12. Testimonials
 * 13. About Page
 * 14. Services Page
 */

// ============================================================
// 1. UTILITIES & CORE
// ============================================================

function getElement(selector) {
    return document.querySelector(selector);
}

function getElements(selector) {
    return document.querySelectorAll(selector);
}

function addEventListenerSafe(element, event, handler) {
    if (element && typeof handler === 'function') {
        element.addEventListener(event, handler);
    }
}

function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func.apply(this, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(this, args);
    };
}

function isMobile() {
    return window.innerWidth <= 768;
}

function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

function getScrollPosition() {
    return window.pageYOffset || document.documentElement.scrollTop;
}

function setupGlobalEventListeners() {
    // Placeholder for analytics or global click tracking
    document.addEventListener('click', function () {});
}

function setupErrorHandling() {
    window.addEventListener('error', function (e) {
        console.error('JavaScript error:', {
            message: e.message,
            filename: e.filename,
            lineno: e.lineno,
            colno: e.colno,
            error: e.error
        });
    });

    window.addEventListener('unhandledrejection', function (e) {
        console.error('Unhandled promise rejection:', {
            reason: e.reason,
            promise: e.promise
        });
    });
}

// Export utilities globally
window.getElement = getElement;
window.getElements = getElements;
window.addEventListenerSafe = addEventListenerSafe;
window.debounce = debounce;
window.isMobile = isMobile;
window.isTouchDevice = isTouchDevice;
window.getScrollPosition = getScrollPosition;


// ============================================================
// 2. NAVIGATION
// ============================================================

function initializeNavigation() {
    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    const currentLangEl = document.getElementById('current-lang');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    if (currentLangEl) currentLangEl.textContent = 'EN';

    // Mobile menu
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }

    // Language selector
    if (langBtn && langDropdown) {
        langBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            langDropdown.classList.toggle('active');
        });

        langDropdown.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                e.preventDefault();
                const lang = e.target.dataset.lang;
                const langNames = {
                    'en': 'EN', 'id': 'ID', 'zh': '中文', 'ko': '한국어', 'ja': '日本語'
                };
                if (currentLangEl && langNames[lang]) {
                    currentLangEl.textContent = langNames[lang];
                }
                langDropdown.classList.remove('active');
            }
        });

        document.addEventListener('click', function () {
            langDropdown.classList.remove('active');
        });
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 80;
                window.scrollTo({ top: target.offsetTop - headerHeight - 20, behavior: 'smooth' });

                const navMenu = document.getElementById('nav-menu');
                const mobileMenuBtn = document.getElementById('mobile-menu-btn');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
                }
            }
        });
    });

    // Header scroll effect
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function () {
            const scrollTop = window.pageYOffset;
            if (scrollTop > 100) {
                header.classList.add('scrolled');
                header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
            } else {
                header.classList.remove('scrolled');
                header.style.boxShadow = 'none';
            }
        });
    }

    // Active nav link tracking
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (sections.length && navLinks.length) {
        window.addEventListener('scroll', function () {
            const scrollY = window.pageYOffset;
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionId = section.getAttribute('id');
                if (scrollY > sectionTop && scrollY <= sectionTop + section.offsetHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        });
    }
}

window.initializeNavigation = initializeNavigation;


// ============================================================
// 3. WHATSAPP WIDGET
// ============================================================

function initializeWhatsAppWidget() {
    const whatsappBtn = document.getElementById('whatsapp-btn');
    const whatsappTooltip = document.getElementById('whatsapp-tooltip');

    if (!whatsappBtn) return;

    const whatsappNumber = '6281588889999';
    const defaultMessage = 'Halo, saya tertarik dengan layanan NUSTRA INDOTEKNIC MANDIRI';

    whatsappBtn.addEventListener('mouseenter', function () {
        if (whatsappTooltip) {
            whatsappTooltip.classList.add('show');
            whatsappTooltip.style.opacity = '1';
            whatsappTooltip.style.visibility = 'visible';
        }
    });

    whatsappBtn.addEventListener('mouseleave', function () {
        if (whatsappTooltip) {
            whatsappTooltip.classList.remove('show');
            whatsappTooltip.style.opacity = '0';
            whatsappTooltip.style.visibility = 'hidden';
        }
    });

    whatsappBtn.addEventListener('click', function () {
        const message = encodeURIComponent(defaultMessage);
        window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
        if (whatsappTooltip) whatsappTooltip.classList.remove('show');
        this.style.transform = 'scale(0.95)';
        setTimeout(() => { this.style.transform = ''; }, 150);
    });

    // Brief tooltip on load
    setTimeout(() => {
        if (whatsappTooltip) {
            whatsappTooltip.classList.add('show');
            setTimeout(() => whatsappTooltip.classList.remove('show'), 3000);
        }
    }, 2000);
}

function updateWhatsAppNumber(newNumber) { window.whatsappNumber = newNumber; }
function updateWhatsAppMessage(newMessage) { window.whatsappMessage = newMessage; }

window.initializeWhatsAppWidget = initializeWhatsAppWidget;
window.updateWhatsAppNumber = updateWhatsAppNumber;
window.updateWhatsAppMessage = updateWhatsAppMessage;


// ============================================================
// 4. ANIMATIONS
// ============================================================

const _observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

function initializeScrollAnimations() {
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, _observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
}

function initializeGalleryInteractions() {
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', function () {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => { this.style.transform = 'scale(1)'; }, 150);
        });
        item.addEventListener('mouseenter', function () {
            this.style.transition = 'transform 0.3s ease';
        });
        item.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1)';
        });
    });
}

function addEntranceAnimation(element, animationType = 'fade', delay = 0) {
    if (!element) return;
    const animations = {
        fade: { initial: { opacity: '0' }, final: { opacity: '1' }, transition: 'opacity 0.6s ease-out' },
        slide: { initial: { opacity: '0', transform: 'translateY(30px)' }, final: { opacity: '1', transform: 'translateY(0)' }, transition: 'opacity 0.6s ease-out, transform 0.6s ease-out' },
        scale: { initial: { opacity: '0', transform: 'scale(0.8)' }, final: { opacity: '1', transform: 'scale(1)' }, transition: 'opacity 0.6s ease-out, transform 0.6s ease-out' }
    };
    const animation = animations[animationType] || animations.fade;
    Object.assign(element.style, animation.initial);
    element.style.transition = animation.transition;
    setTimeout(() => { Object.assign(element.style, animation.final); }, delay);
}

function addParallaxEffect(elements, speed = 0.5) {
    if (!elements || elements.length === 0) return;
    let ticking = false;
    function updateParallax() {
        const scrollTop = window.pageYOffset;
        elements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const elementTop = rect.top + scrollTop;
            if (scrollTop + window.innerHeight > elementTop && scrollTop < elementTop + element.offsetHeight) {
                element.style.transform = `translateY(${-(scrollTop - elementTop) * speed}px)`;
            }
        });
    }
    window.addEventListener('scroll', function () {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
            setTimeout(() => ticking = false, 16);
        }
    });
}

function addStaggeredReveal(items, stagger = 100) {
    if (!items || items.length === 0) return;
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const index = Array.from(items).indexOf(entry.target);
                setTimeout(() => addEntranceAnimation(entry.target, 'slide'), index * stagger);
                observer.unobserve(entry.target);
            }
        });
    }, _observerOptions);
    items.forEach(item => observer.observe(item));
}

function initializeLoadingAnimations() {
    document.body.classList.add('loading');
    window.addEventListener('load', function () {
        setTimeout(() => {
            document.body.classList.remove('loading');
            document.body.classList.add('loaded');
        }, 500);
    });
}

function initializeAnimations() {
    initializeScrollAnimations();
    initializeGalleryInteractions();
}

window.initializeAnimations = initializeAnimations;
window.addEntranceAnimation = addEntranceAnimation;
window.addParallaxEffect = addParallaxEffect;
window.addStaggeredReveal = addStaggeredReveal;


// ============================================================
// 5. IMAGE MODAL
// ============================================================

let currentZoom = 1;
let isDragging = false;
let dragStart = { x: 0, y: 0 };
let imagePosition = { x: 0, y: 0 };

function openImageModal(imageSrc, title) {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    if (!modal || !modalImage) return;

    modalImage.src = imageSrc;
    modalImage.alt = title || '';
    currentZoom = 1;
    imagePosition = { x: 0, y: 0 };
    updateImageTransform();
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    setupModalImageProtection();

    setTimeout(() => {
        if (typeof reinitializeLucideIcons === 'function') reinitializeLucideIcons();
    }, 100);
}

function closeImageModal() {
    const modal = document.getElementById('imageModal');
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    currentZoom = 1;
    imagePosition = { x: 0, y: 0 };
}

function resetZoom() {
    currentZoom = 1;
    imagePosition = { x: 0, y: 0 };
    updateImageTransform();
}

function updateImageTransform() {
    const modalImage = document.getElementById('modalImage');
    if (modalImage) {
        modalImage.style.transform = `translate(${imagePosition.x}px, ${imagePosition.y}px) scale(${currentZoom})`;
    }
}

function setupImageDragging() {
    const modalImage = document.getElementById('modalImage');
    if (!modalImage) return;

    modalImage.addEventListener('mousedown', function (e) {
        if (currentZoom > 1) {
            isDragging = true;
            dragStart.x = e.clientX - imagePosition.x;
            dragStart.y = e.clientY - imagePosition.y;
            modalImage.style.cursor = 'grabbing';
        }
    });
    modalImage.addEventListener('mousemove', function (e) {
        if (isDragging && currentZoom > 1) {
            imagePosition.x = e.clientX - dragStart.x;
            imagePosition.y = e.clientY - dragStart.y;
            updateImageTransform();
        }
    });
    const endDrag = function () {
        isDragging = false;
        if (modalImage) modalImage.style.cursor = currentZoom > 1 ? 'grab' : 'default';
    };
    modalImage.addEventListener('mouseup', endDrag);
    modalImage.addEventListener('mouseleave', endDrag);

    // Touch
    modalImage.addEventListener('touchstart', function (e) {
        if (currentZoom > 1) {
            isDragging = true;
            const t = e.touches[0];
            dragStart.x = t.clientX - imagePosition.x;
            dragStart.y = t.clientY - imagePosition.y;
        }
    });
    modalImage.addEventListener('touchmove', function (e) {
        if (isDragging && currentZoom > 1) {
            e.preventDefault();
            const t = e.touches[0];
            imagePosition.x = t.clientX - dragStart.x;
            imagePosition.y = t.clientY - dragStart.y;
            updateImageTransform();
        }
    });
    modalImage.addEventListener('touchend', endDrag);
}

function setupMouseWheelZoom() {
    const container = document.querySelector('.image-zoom-container');
    if (!container) return;
    container.addEventListener('wheel', function (e) {
        e.preventDefault();
        currentZoom = Math.max(0.5, Math.min(5, e.deltaY < 0 ? currentZoom * 1.1 : currentZoom / 1.1));
        updateImageTransform();
    });
}

function setupModalImageProtection() {
    const modalImage = document.getElementById('modalImage');
    const modal = document.getElementById('imageModal');
    if (!modalImage || !modal) return;
    [modalImage, modal].forEach(el => {
        el.addEventListener('contextmenu', e => { e.preventDefault(); return false; });
        el.addEventListener('dragstart', e => { e.preventDefault(); return false; });
    });
    modal.addEventListener('selectstart', e => { e.preventDefault(); return false; });
}

function setupGalleryImageProtection() {
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('contextmenu', e => { e.preventDefault(); return false; });
        img.addEventListener('dragstart', e => { e.preventDefault(); return false; });
    });
}

function initializeImageModal() {
    setupGalleryImageProtection();
    setupImageDragging();
    setupMouseWheelZoom();
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeImageModal();
    });
}

window.openImageModal = openImageModal;
window.closeImageModal = closeImageModal;
window.resetZoom = resetZoom;


// ============================================================
// 6. LUCIDE ICONS
// ============================================================

function reinitializeLucideIcons() {
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

window.reinitializeLucideIcons = reinitializeLucideIcons;


// ============================================================
// 7. CONTACT FORM
// ============================================================

function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handleContactFormSubmission(this);
    });

    contactForm.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('blur', function () { validateContactField(this); });
        input.addEventListener('input', function () { clearContactFieldError(this); });
    });

    // Phone formatting
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.startsWith('0')) value = '62' + value.substring(1);
            if (value.length > 2) value = '+' + value.substring(0, 2) + ' ' + value.substring(2);
            if (value.length > 6) value = value.substring(0, 6) + ' ' + value.substring(6);
            if (value.length > 11) value = value.substring(0, 11) + ' ' + value.substring(11);
            e.target.value = value;
        });
    }

    // Auto-resize textarea
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        messageTextarea.addEventListener('input', function () {
            this.style.height = 'auto';
            this.style.height = this.scrollHeight + 'px';
        });
    }

    // FAQ accordion
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', function () {
                document.querySelectorAll('.faq-item').forEach(other => {
                    if (other !== item) other.classList.remove('active');
                });
                item.classList.toggle('active');
            });
        }
    });

    // Success modal close
    const successModal = document.getElementById('success-modal');
    const closeModalBtn = document.getElementById('close-modal');
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => successModal.classList.remove('active'));
        successModal.addEventListener('click', function (e) {
            if (e.target === successModal) successModal.classList.remove('active');
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && successModal.classList.contains('active')) {
                successModal.classList.remove('active');
            }
        });
    }

    // CTA button scroll to form
    const ctaBtn = document.querySelector('.cta-btn');
    if (ctaBtn) {
        ctaBtn.addEventListener('click', function (e) {
            e.preventDefault();
            contactForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => { const name = document.getElementById('name'); if (name) name.focus(); }, 500);
        });
    }

    // Scroll animations for contact
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.contact-card, .faq-item').forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${i * 0.1}s`;
        observer.observe(el);
    });
}

function validateContactField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';

    clearContactFieldError(field);

    if (field.required && !value) {
        isValid = false; errorMessage = 'This field is required';
    }
    if ((fieldName === 'email') && value) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            isValid = false; errorMessage = 'Please enter a valid email address';
        }
    }
    if ((fieldName === 'phone' || field.type === 'tel') && value) {
        if (!/^[\+]?[0-9\s\-\(\)]{10,}$/.test(value)) {
            isValid = false; errorMessage = 'Please enter a valid phone number';
        }
    }

    if (!isValid) showContactFieldError(field, errorMessage);
    return isValid;
}

function showContactFieldError(field, message) {
    field.style.borderColor = '#dc3545';
    const existing = field.parentNode.querySelector('.error-message');
    if (existing) existing.remove();
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    Object.assign(errorDiv.style, { color: '#dc3545', fontSize: '0.875rem', marginTop: '0.25rem' });
    field.parentNode.appendChild(errorDiv);
}

function clearContactFieldError(field) {
    field.style.borderColor = '#000000';
    const err = field.parentNode.querySelector('.error-message');
    if (err) err.remove();
}

async function handleContactFormSubmission(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';
    const formInputs = form.querySelectorAll('input[required], textarea[required]');
    let isFormValid = true;

    formInputs.forEach(input => { if (!validateContactField(input)) isFormValid = false; });

    if (!isFormValid) { showGlobalNotification('Please correct the errors below', 'error'); return; }

    if (submitBtn) { submitBtn.textContent = 'Sending...'; submitBtn.disabled = true; }
    form.style.opacity = '0.6';
    form.style.pointerEvents = 'none';

    try {
        await new Promise((resolve, reject) => {
            setTimeout(() => Math.random() > 0.1 ? resolve() : reject(new Error('Error')), 1500);
        });

        showGlobalNotification('Thank you! Your message has been sent successfully.', 'success');
        form.reset();

        const successModal = document.getElementById('success-modal');
        if (successModal) successModal.classList.add('active');

    } catch (err) {
        showGlobalNotification('Failed to send message. Please try again later.', 'error');
    } finally {
        if (submitBtn) { submitBtn.textContent = originalText; submitBtn.disabled = false; }
        form.style.opacity = '1';
        form.style.pointerEvents = 'auto';
    }
}

window.initializeContactForm = initializeContactForm;


// ============================================================
// 8. SHARED NOTIFICATION SYSTEM
// ============================================================

function showGlobalNotification(message, type = 'info', duration = 5000) {
    document.querySelectorAll('.g-notification').forEach(n => n.remove());

    const notification = document.createElement('div');
    notification.className = 'g-notification';
    notification.textContent = message;
    Object.assign(notification.style, {
        position: 'fixed', top: '100px', right: '20px',
        padding: '1rem 1.5rem', background: 'var(--primary-black, #000)',
        color: 'white', fontWeight: '600', fontSize: '14px',
        zIndex: '10000', transform: 'translateX(110%)',
        transition: 'transform 0.3s ease-in-out',
        maxWidth: '300px', wordWrap: 'break-word',
        border: '2px solid var(--accent-yellow, #FFD700)'
    });

    document.body.appendChild(notification);
    setTimeout(() => { notification.style.transform = 'translateX(0)'; }, 10);
    setTimeout(() => {
        notification.style.transform = 'translateX(110%)';
        setTimeout(() => { if (notification.parentNode) notification.remove(); }, 300);
    }, duration);
    notification.addEventListener('click', () => {
        notification.style.transform = 'translateX(110%)';
        setTimeout(() => { if (notification.parentNode) notification.remove(); }, 300);
    });
}

// Legacy alias used in various page scripts
function showNotification(message, duration = 3000) {
    showGlobalNotification(message, 'info', duration);
}

window.showNotification = showNotification;
window.showGlobalNotification = showGlobalNotification;


// ============================================================
// 9. BLOG
// ============================================================

function initializeBlog() {
    // Support both .article-item and .article-card selectors
    const categoryBtns = document.querySelectorAll('.category-btn, .filter-btn[data-category]');
    const articleItems = document.querySelectorAll('.article-item, .article-card');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn') || document.querySelector('.search-btn');
    const sortSelect = document.getElementById('sort-select');
    const newsletterForm = document.getElementById('newsletter-form') || document.querySelector('.newsletter-form');

    if (!articleItems.length) return;

    // Category filter
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category') || this.getAttribute('data-filter');

            articleItems.forEach(item => {
                const show = category === 'all' || item.getAttribute('data-category') === category;
                if (show) {
                    item.style.display = 'grid';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'translateY(0)'; }, 10);
                } else {
                    item.style.opacity = '0'; item.style.transform = 'translateY(20px)';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // Search
    function performSearch() {
        if (!searchInput) return;
        const term = searchInput.value.toLowerCase();

        articleItems.forEach(item => {
            const titleEl = item.querySelector('.article-title, h3');
            const excerptEl = item.querySelector('.article-excerpt, p');
            const title = titleEl ? titleEl.textContent.toLowerCase() : '';
            const excerpt = excerptEl ? excerptEl.textContent.toLowerCase() : '';
            const show = !term || title.includes(term) || excerpt.includes(term);

            if (show) {
                item.style.display = 'grid';
                setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'translateY(0)'; }, 10);
            } else {
                item.style.opacity = '0'; item.style.transform = 'translateY(20px)';
                setTimeout(() => { item.style.display = 'none'; }, 300);
            }
        });

        categoryBtns.forEach(b => b.classList.remove('active'));
        if (categoryBtns[0]) categoryBtns[0].classList.add('active');
    }

    if (searchBtn) searchBtn.addEventListener('click', performSearch);
    if (searchInput) {
        searchInput.addEventListener('keypress', e => { if (e.key === 'Enter') performSearch(); });
        searchInput.addEventListener('input', function () { if (!this.value) performSearch(); });
    }

    // Sort
    if (sortSelect) {
        sortSelect.addEventListener('change', function () {
            const grid = document.querySelector('.articles-list, .articles-grid');
            if (!grid) return;
            const visible = Array.from(articleItems).filter(a =>
                a.style.display !== 'none' && window.getComputedStyle(a).display !== 'none'
            );
            if (this.value === 'oldest') visible.reverse();
            else if (this.value === 'popular') visible.sort(() => Math.random() - 0.5);
            visible.forEach(a => grid.appendChild(a));
        });
    }

    // Pagination
    const pageNumbers = document.querySelectorAll('.page-number');
    const prevBtn = document.getElementById('prev-btn') || document.querySelector('.pagination-btn:first-child');
    const nextBtn = document.getElementById('next-btn') || document.querySelector('.pagination-btn:last-child');

    pageNumbers.forEach(btn => {
        btn.addEventListener('click', function () {
            pageNumbers.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const section = document.querySelector('.articles-section, .blog-grid');
            if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    if (nextBtn) {
        nextBtn.addEventListener('click', function () {
            const active = document.querySelector('.page-number.active');
            if (active && active.nextElementSibling && active.nextElementSibling.classList.contains('page-number')) {
                pageNumbers.forEach(b => b.classList.remove('active'));
                active.nextElementSibling.classList.add('active');
            }
        });
    }
    if (prevBtn) {
        prevBtn.addEventListener('click', function () {
            const active = document.querySelector('.page-number.active');
            if (active && active.previousElementSibling && active.previousElementSibling.classList.contains('page-number')) {
                pageNumbers.forEach(b => b.classList.remove('active'));
                active.previousElementSibling.classList.add('active');
            }
        });
    }

    // Newsletter
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            showGlobalNotification('Terima kasih telah subscribe! Update akan dikirim ke: ' + email);
            this.reset();
        });
    }

    // Scroll animation
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    articleItems.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.6s ease ${i * 0.1}s`;
        observer.observe(item);
    });

    // Parallax
    const heroImage = document.querySelector('.blog-hero-bg img');
    if (heroImage) {
        window.addEventListener('scroll', function () {
            heroImage.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
        });
    }
}


// ============================================================
// 10. GALLERY
// ============================================================

function initializeGallery() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const viewBtns = document.querySelectorAll('.view-btn');
    const galleryGrid = document.getElementById('gallery-grid');

    if (!galleryItems.length) return;

    // Filter
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;

            galleryItems.forEach((item, index) => {
                const show = filter === 'all' || item.dataset.category === filter;
                if (show) {
                    item.style.display = 'block';
                    setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'translateY(0)'; }, index * 30);
                } else {
                    item.style.opacity = '0'; item.style.transform = 'translateY(20px)';
                    setTimeout(() => { item.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // View mode
    if (galleryGrid) {
        viewBtns.forEach(btn => {
            btn.addEventListener('click', function () {
                viewBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                galleryGrid.classList.remove('view-grid', 'view-masonry', 'view-list');
                galleryGrid.classList.add(`view-${this.dataset.view}`);
            });
        });
    }

    // Lightbox
    let currentImageIndex = 0;
    const galleryImages = [];

    galleryItems.forEach((item, index) => {
        const img = item.querySelector('img');
        const title = item.querySelector('.overlay-content h3')?.textContent || '';
        const description = item.querySelector('.overlay-content p')?.textContent || '';
        if (img) galleryImages.push({ src: img.src, alt: img.alt, title, description });

        item.addEventListener('click', function () { openLightbox(index); });
    });

    function openLightbox(index) {
        currentImageIndex = index;
        const lightbox = document.getElementById('lightbox');
        const image = galleryImages[index];
        if (!lightbox || !image) return;

        const lightboxImage = document.getElementById('lightbox-image');
        const lightboxTitle = document.getElementById('lightbox-title');
        const lightboxDescription = document.getElementById('lightbox-description');
        const lightboxCurrent = document.getElementById('lightbox-current');
        const lightboxTotal = document.getElementById('lightbox-total');

        if (lightboxImage) { lightboxImage.src = image.src; lightboxImage.alt = image.alt; }
        if (lightboxTitle) lightboxTitle.textContent = image.title;
        if (lightboxDescription) lightboxDescription.textContent = image.description;
        if (lightboxCurrent) lightboxCurrent.textContent = index + 1;
        if (lightboxTotal) lightboxTotal.textContent = galleryImages.length;

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    window.closeLightbox = function () {
        const lightbox = document.getElementById('lightbox');
        if (lightbox) { lightbox.classList.remove('active'); document.body.style.overflow = 'auto'; }
    };
    window.nextImage = function () { currentImageIndex = (currentImageIndex + 1) % galleryImages.length; openLightbox(currentImageIndex); };
    window.prevImage = function () { currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length; openLightbox(currentImageIndex); };

    document.addEventListener('keydown', function (e) {
        const lightbox = document.getElementById('lightbox');
        if (lightbox && lightbox.classList.contains('active')) {
            if (e.key === 'Escape') window.closeLightbox();
            else if (e.key === 'ArrowRight') window.nextImage();
            else if (e.key === 'ArrowLeft') window.prevImage();
        }
    });

    // Video modal
    window.playVideo = function (videoUrl) {
        const modal = document.getElementById('video-modal');
        const iframe = document.getElementById('video-iframe');
        if (modal && iframe) {
            iframe.src = videoUrl + '?autoplay=1';
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };
    window.closeVideoModal = function () {
        const modal = document.getElementById('video-modal');
        const iframe = document.getElementById('video-iframe');
        if (modal && iframe) { modal.classList.remove('active'); iframe.src = ''; document.body.style.overflow = 'auto'; }
    };

    // Load more
    const loadMoreGalleryBtn = document.getElementById('load-more-gallery');
    if (loadMoreGalleryBtn) {
        loadMoreGalleryBtn.addEventListener('click', function () {
            this.disabled = true;
            this.textContent = 'Loading...';
            setTimeout(() => {
                this.disabled = false;
                this.textContent = 'Load More Images';
                showGlobalNotification('All images loaded');
            }, 1500);
        });
    }

    // Lazy loading
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); }
                    obs.unobserve(img);
                }
            });
        });
        document.querySelectorAll('img[loading="lazy"], img[data-src]').forEach(img => imageObserver.observe(img));
    }

    // Item animations
    const itemObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }, index * 50);
            }
        });
    }, { threshold: 0.1 });

    galleryItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        itemObserver.observe(item);
    });

    // Stats counter
    const galleryStats = document.querySelector('.gallery-stats');
    if (galleryStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll('.stat-number').forEach(stat => {
                        animateCounter(stat, parseInt(stat.dataset.target));
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(galleryStats);
    }

    // Parallax
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.gallery-hero-bg img');
        const heroContent = document.querySelector('.gallery-hero-content');
        if (heroImage && scrolled < window.innerHeight) heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
        if (heroContent && scrolled < window.innerHeight) heroContent.style.opacity = 1 - scrolled / window.innerHeight;
    });

    // Download / share helpers
    window.downloadImage = function (imageSrc, imageName) {
        fetch(imageSrc).then(r => r.blob()).then(blob => {
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url; a.download = imageName || 'image.jpg';
            document.body.appendChild(a); a.click();
            URL.revokeObjectURL(url); document.body.removeChild(a);
        }).catch(err => console.error('Download error:', err));
    };

    window.shareImage = function (imageSrc, imageTitle) {
        if (navigator.share) {
            navigator.share({ title: imageTitle, text: 'NUSTRA INDOTEKNIC MANDIRI', url: window.location.href })
                .catch(err => console.log('Share error:', err));
        } else {
            navigator.clipboard.writeText(window.location.href);
            showGlobalNotification('Link copied to clipboard!');
        }
    };
}


// ============================================================
// 11. PORTFOLIO
// ============================================================

function initializePortfolio() {
    const portfolioDataElement = document.getElementById('portfolio-data');
    const portfolioData = portfolioDataElement ? JSON.parse(portfolioDataElement.textContent) : [];
    const categoryBtns = document.querySelectorAll('.category-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    if (!portfolioCards.length) return;

    // Category filter
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            categoryBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category');

            portfolioCards.forEach(card => {
                const show = category === 'all' || card.getAttribute('data-category') === category;
                if (show) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 10);
                } else {
                    card.style.opacity = '0'; card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });

            const grid = document.querySelector('.portfolio-grid-section');
            if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    // View detail buttons
    document.querySelectorAll('.btn-view-detail').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = parseInt(this.getAttribute('data-portfolio-id'));
            const portfolio = portfolioData.find(p => p.id === id);
            if (portfolio) openPortfolioModal(portfolio);
        });
    });

    // Portfolio modal
    window.openPortfolioModal = function (portfolio) {
        const modal = document.getElementById('portfolio-modal');
        const modalBody = document.getElementById('portfolio-modal-body');
        if (!modal || !modalBody) return;

        const servicesHTML = (portfolio.services || []).map(s => `<span class="service-tag">${s}</span>`).join('');
        const resultsHTML = (portfolio.results || []).map(r => `<div class="result-item"><div class="result-icon">✓</div><div class="result-text">${r}</div></div>`).join('');

        modalBody.innerHTML = `
            <img src="${portfolio.image}" alt="${portfolio.title}" class="modal-image" />
            <span class="modal-category">${portfolio.category}</span>
            <h2 class="modal-title">${portfolio.title}</h2>
            <p class="modal-description">${portfolio.description}</p>
            <div class="modal-details-grid">
                <div class="modal-detail-item"><div class="modal-detail-label">Client</div><div class="modal-detail-value">${portfolio.client}</div></div>
                <div class="modal-detail-item"><div class="modal-detail-label">Location</div><div class="modal-detail-value">${portfolio.location}</div></div>
                <div class="modal-detail-item"><div class="modal-detail-label">Year</div><div class="modal-detail-value">${portfolio.year}</div></div>
                <div class="modal-detail-item"><div class="modal-detail-label">Duration</div><div class="modal-detail-value">${portfolio.duration}</div></div>
                <div class="modal-detail-item"><div class="modal-detail-label">Project Value</div><div class="modal-detail-value">${portfolio.value}</div></div>
            </div>
            <div class="modal-section"><h3 class="modal-section-title">Services Provided</h3><div class="services-list">${servicesHTML}</div></div>
            <div class="modal-section"><h3 class="modal-section-title">Key Results</h3><div class="results-list">${resultsHTML}</div></div>
        `;

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closePortfolioModal = function () {
        const modal = document.getElementById('portfolio-modal');
        if (modal) { modal.classList.remove('active'); document.body.style.overflow = 'auto'; }
    };

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') window.closePortfolioModal && window.closePortfolioModal();
    });

    // Scroll animations
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    portfolioCards.forEach((card, i) => {
        card.style.opacity = '0'; card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${i * 0.1}s`;
        observer.observe(card);
    });

    document.querySelectorAll('.stat-card').forEach((card, i) => {
        card.style.opacity = '0'; card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${i * 0.15}s`;
        observer.observe(card);
    });

    // Stats counter
    const statsSection = document.querySelector('.portfolio-stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.stat-number').forEach(stat => {
                        const text = stat.textContent;
                        const value = parseInt(text.replace(/\D/g, ''));
                        if (value) {
                            stat.textContent = '0';
                            animateCounter(stat, value);
                            setTimeout(() => {
                                if (text.includes('+')) stat.textContent += '+';
                                if (text.includes('B')) stat.textContent += 'B+';
                            }, 2100);
                        }
                    });
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }

    // Parallax
    const heroImage = document.querySelector('.portfolio-hero-bg img');
    if (heroImage) {
        window.addEventListener('scroll', function () {
            heroImage.style.transform = `translateY(${window.pageYOffset * 0.5}px)`;
        });
    }
}


// ============================================================
// 12. PRODUCT CATALOG
// ============================================================

const productsData = {
    'product-1': { name: 'Excavator Bucket - CAT 320D', category: 'Heavy Equipment', description: 'Original excavator bucket untuk Caterpillar 320D series dengan material high-grade steel untuk durability maksimal', image: 'img/products/excavator-bucket.jpg', partNumber: '123-4567-890', availability: 'In Stock', brand: 'Caterpillar', warranty: '12 Months', specs: ['Material: High-grade steel', 'Capacity: 1.2 cubic meters', 'Weight: 850 kg', 'Compatible: CAT 320D, 320E series', 'Certification: ISO 9001'] },
    'product-2': { name: 'Hydraulic Cylinder - Komatsu PC200', category: 'Heavy Equipment', description: 'Hydraulic cylinder berkualitas tinggi untuk boom arm Komatsu PC200 series', image: 'img/products/hydraulic-cylinder.jpg', partNumber: '456-7890-123', availability: 'In Stock', brand: 'Komatsu', warranty: '12 Months', specs: ['Bore diameter: 140mm', 'Stroke length: 1200mm', 'Working pressure: 350 bar', 'Material: Chrome-plated steel', 'Seals: High-pressure polyurethane'] },
    'product-3': { name: 'Rock Drill Bit Set', category: 'Mining Components', description: 'High-durability drill bits untuk mining operations dengan teknologi terbaru', image: 'img/products/rock-drill-bit.jpg', partNumber: '789-1234-567', availability: 'In Stock', brand: 'Premium Grade', warranty: '6 Months', specs: ['Set contains: 10 pieces', 'Diameter range: 32-89mm', 'Material: Tungsten carbide', 'Application: Hard rock drilling', 'Life expectancy: 500+ hours'] },
    'product-4': { name: 'Main Hydraulic Pump', category: 'Hydraulic Systems', description: 'High-pressure hydraulic pump untuk various heavy equipment dengan performa optimal', image: 'img/products/hydraulic-pump.jpg', partNumber: '234-5678-901', availability: 'Pre-Order (2-3 weeks)', brand: 'Kawasaki', warranty: '18 Months', specs: ['Flow rate: 280 L/min', 'Max pressure: 400 bar', 'Power: 250 kW', 'Type: Variable displacement', 'Efficiency: >92%'] },
    'product-5': { name: 'ECU Control Module', category: 'Electrical Components', description: 'Electronic control unit untuk engine management dengan teknologi canggih', image: 'img/products/control-module.jpg', partNumber: '567-8901-234', availability: 'In Stock', brand: 'Denso', warranty: '24 Months', specs: ['Voltage: 24V DC', 'Operating temp: -40°C to 85°C', 'Processor: 32-bit', 'Memory: 512KB Flash', 'Protocol: CAN Bus compatible'] },
    'product-6': { name: 'Track Link Assembly', category: 'Heavy Equipment', description: 'Durable track links untuk excavator dan bulldozer dengan kualitas terjamin', image: 'img/products/track-link.jpg', partNumber: '890-1234-567', availability: 'In Stock', brand: 'Various', warranty: '12 Months', specs: ['Pitch: 216mm', 'Links per set: 50 pieces', 'Material: Forged steel', 'Heat treatment: Induction hardened', 'Compatible: Multiple models'] }
};

let inquiryList = [];

function initializeProductCatalog() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    if (!productCards.length) return;

    // Filter
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const category = this.dataset.category;
            productCards.forEach(card => {
                const show = category === 'all' || card.dataset.category === category;
                if (show) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, 10);
                } else {
                    card.style.opacity = '0'; card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // Scroll animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }, index * 50);
            }
        });
    }, { threshold: 0.1 });

    productCards.forEach(card => {
        card.style.opacity = '0'; card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Load more
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function () {
            this.disabled = true; this.textContent = 'Loading...';
            setTimeout(() => {
                this.disabled = false; this.textContent = 'Load More Products';
                showGlobalNotification('Semua produk telah ditampilkan');
            }, 1500);
        });
    }

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeProductModal(); });
}

window.openProductModal = function (productId) {
    const modal = document.getElementById('productModal');
    const product = productsData[productId];
    if (!modal || !product) return;

    document.getElementById('modal-product-image') && (document.getElementById('modal-product-image').src = product.image);
    document.getElementById('modal-category') && (document.getElementById('modal-category').textContent = product.category);
    document.getElementById('modal-title') && (document.getElementById('modal-title').textContent = product.name);
    document.getElementById('modal-description') && (document.getElementById('modal-description').textContent = product.description);
    document.getElementById('modal-part-number') && (document.getElementById('modal-part-number').textContent = product.partNumber);
    document.getElementById('modal-availability') && (document.getElementById('modal-availability').textContent = product.availability);
    document.getElementById('modal-brand') && (document.getElementById('modal-brand').textContent = product.brand);
    document.getElementById('modal-warranty') && (document.getElementById('modal-warranty').textContent = product.warranty);

    const specsList = document.getElementById('modal-specs-list');
    if (specsList) {
        specsList.innerHTML = '';
        product.specs.forEach(spec => {
            const li = document.createElement('li'); li.textContent = spec; specsList.appendChild(li);
        });
    }
    modal.dataset.currentProduct = product.name;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
};

window.closeProductModal = function () {
    const modal = document.getElementById('productModal');
    if (modal) { modal.classList.remove('active'); document.body.style.overflow = 'auto'; }
};

window.inquireProduct = function (productName) {
    const modal = document.getElementById('productModal');
    const name = productName || (modal ? modal.dataset.currentProduct : '');
    const message = encodeURIComponent(`Halo, saya tertarik dengan produk:\n\n${name}\n\nBisakah Anda memberikan informasi lebih lanjut dan harga?`);
    window.open(`https://wa.me/6281588889999?text=${message}`, '_blank');
    window.closeProductModal();
};

window.addToInquiryList = function () {
    const modal = document.getElementById('productModal');
    if (modal && modal.dataset.currentProduct) {
        const name = modal.dataset.currentProduct;
        if (!inquiryList.includes(name)) {
            inquiryList.push(name);
            showGlobalNotification(`${name} ditambahkan ke inquiry list`);
            const counter = document.getElementById('inquiry-counter');
            if (counter) { counter.textContent = inquiryList.length; counter.style.display = inquiryList.length > 0 ? 'flex' : 'none'; }
        } else {
            showGlobalNotification(`${name} sudah ada di inquiry list`);
        }
    }
};

window.viewInquiryList = function () {
    if (!inquiryList.length) { showGlobalNotification('Inquiry list kosong'); return; }
    const message = inquiryList.map((item, i) => `${i + 1}. ${item}`).join('\n');
    const wa = encodeURIComponent(`Halo, saya tertarik dengan produk-produk berikut:\n\n${message}\n\nBisakah Anda memberikan informasi dan penawaran harga?`);
    window.open(`https://wa.me/6281588889999?text=${wa}`, '_blank');
};

window.downloadCatalog = function () {
    showGlobalNotification('Mempersiapkan download katalog...');
    setTimeout(() => showGlobalNotification('Katalog akan segera didownload'), 1000);
};


// ============================================================
// 13. TESTIMONIALS
// ============================================================

function initializeTestimonials() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const testimonialCards = document.querySelectorAll('.testimonial-card');

    if (!testimonialCards.length) return;

    // Filter
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const filter = this.dataset.filter;

            testimonialCards.forEach((card, index) => {
                const show = filter === 'all' || card.dataset.category === filter;
                if (show) {
                    card.style.display = 'block';
                    setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; }, index * 30);
                } else {
                    card.style.opacity = '0'; card.style.transform = 'translateY(20px)';
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // Load more
    const loadMoreBtn = document.getElementById('load-more-testimonials');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function () {
            this.disabled = true; this.textContent = 'Loading...';
            setTimeout(() => {
                this.disabled = false; this.textContent = 'Load More Testimonials';
                showGlobalNotification('All testimonials loaded');
            }, 1500);
        });
    }

    // Review modal
    window.openReviewForm = function () {
        const modal = document.getElementById('review-modal');
        if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
    };
    window.closeReviewForm = function () {
        const modal = document.getElementById('review-modal');
        const form = document.getElementById('review-form');
        if (modal) { modal.classList.remove('active'); document.body.style.overflow = 'auto'; }
        if (form) form.reset();
        resetStarRating();
    };

    // Star rating
    const starInputs = document.querySelectorAll('.star-input');
    const ratingValue = document.getElementById('rating-value');
    let selectedRating = 0;

    function resetStarRating() {
        selectedRating = 0;
        if (ratingValue) ratingValue.value = '';
        starInputs.forEach(s => { s.textContent = '☆'; s.classList.remove('active'); });
    }

    function highlightStars(rating) {
        starInputs.forEach((star, index) => {
            if (index < rating) { star.textContent = '★'; star.classList.add('active'); }
            else { star.textContent = '☆'; star.classList.remove('active'); }
        });
    }

    starInputs.forEach(star => {
        star.addEventListener('click', function () {
            selectedRating = parseInt(this.dataset.rating);
            if (ratingValue) ratingValue.value = selectedRating;
            highlightStars(selectedRating);
        });
        star.addEventListener('mouseenter', function () { highlightStars(parseInt(this.dataset.rating)); });
    });

    const starRating = document.getElementById('star-rating');
    if (starRating) starRating.addEventListener('mouseleave', () => highlightStars(selectedRating));

    // Review form submit
    const reviewForm = document.getElementById('review-form');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!ratingValue || !ratingValue.value) { showGlobalNotification('Please select a rating'); return; }
            showGlobalNotification('Thank you for your review! We will publish it after verification.');
            window.closeReviewForm();
        });
    }

    document.addEventListener('keydown', e => { if (e.key === 'Escape') window.closeReviewForm && window.closeReviewForm(); });

    // Scroll animation
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    [...testimonialCards, ...document.querySelectorAll('.featured-card')].forEach(card => {
        card.style.opacity = '0'; card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}


// ============================================================
// 14. ABOUT PAGE
// ============================================================

function initializeAboutPage() {
    if (!document.querySelector('.about-hero-content') && !document.querySelector('.stats-section') && !document.querySelector('.timeline-item')) return;

    // Stats counter
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.querySelectorAll('.stat-number').forEach(stat => {
                        animateCounter(stat, parseInt(stat.dataset.target));
                    });
                    entry.target.classList.add('animated');
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        statsObserver.observe(statsSection);
    }

    // Fade-in elements
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    document.querySelectorAll('.value-card, .why-item, .cert-card, .vm-card').forEach(el => {
        el.style.opacity = '0'; el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        fadeInObserver.observe(el);
    });

    // Timeline
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateX(0)'; }, index * 100);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = '0'; item.style.transform = 'translateX(-50px)';
        item.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        timelineObserver.observe(item);
    });

    // Hero parallax
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.about-hero-content');
        if (heroContent && scrolled < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - scrolled / window.innerHeight;
        }
    });
}


// ============================================================
// 15. SERVICES PAGE
// ============================================================

function initializeServicesPage() {
    if (!document.querySelector('.services-quick-nav') && !document.querySelector('.service-detail')) return;

    // Quick nav active state
    const quickNavItems = document.querySelectorAll('.quick-nav-item');
    const serviceDetailSections = document.querySelectorAll('.service-detail');

    if (quickNavItems.length) {
        window.addEventListener('scroll', function () {
            const scrollPos = window.pageYOffset + 150;
            serviceDetailSections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionId = section.getAttribute('id');
                if (scrollPos >= sectionTop && scrollPos < sectionTop + section.offsetHeight) {
                    quickNavItems.forEach(item => {
                        item.classList.remove('active');
                        if (item.getAttribute('href') === `#${sectionId}`) item.classList.add('active');
                    });
                }
            });
        });
    }

    // Fade-in animations
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

    document.querySelectorAll('.service-detail-content, .service-detail-image, .benefit-card, .feature-item').forEach(el => {
        el.style.opacity = '0'; el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        fadeInObserver.observe(el);
    });

    // Service badges
    const badgeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.style.transform = 'scale(1)'; entry.target.style.opacity = '1'; }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.service-badge').forEach(badge => {
        badge.style.transform = 'scale(0)'; badge.style.opacity = '0';
        badge.style.transition = 'all 0.5s cubic-bezier(0.68,-0.55,0.265,1.55)';
        badgeObserver.observe(badge);
    });

    // Process steps
    const stepsObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateY(0)'; }, index * 100);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.step-item').forEach(item => {
        item.style.opacity = '0'; item.style.transform = 'translateY(30px)';
        item.style.transition = 'all 0.5s ease';
        stepsObserver.observe(item);
    });

    // Feature items
    const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => { entry.target.style.opacity = '1'; entry.target.style.transform = 'translateX(0)'; }, index * 100);
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('.feature-item').forEach(item => {
        item.style.opacity = '0'; item.style.transform = 'translateX(-30px)';
        item.style.transition = 'all 0.5s ease';
        featureObserver.observe(item);
    });

    // Brand items
    document.querySelectorAll('.brand-item').forEach((item, index) => {
        item.style.opacity = '0'; item.style.transform = 'translateY(20px)';
        setTimeout(() => {
            item.style.transition = 'all 0.4s ease';
            item.style.opacity = '1'; item.style.transform = 'translateY(0)';
        }, index * 50);
    });

    // Parallax
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        const heroImage = document.querySelector('.services-hero-bg img');
        const heroContent = document.querySelector('.services-hero-content');
        if (heroImage && scrolled < window.innerHeight) heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
        if (heroContent && scrolled < window.innerHeight) heroContent.style.opacity = 1 - scrolled / window.innerHeight;
    });

    // Share service
    window.shareService = function (serviceName) {
        if (navigator.share) {
            navigator.share({ title: `${serviceName} - NUSTRA INDOTEKNIC MANDIRI`, text: `Lihat layanan ${serviceName}`, url: window.location.href })
                .catch(err => console.log('Share error:', err));
        } else {
            navigator.clipboard.writeText(window.location.href);
            showGlobalNotification('Link copied to clipboard!');
        }
    };
}


// ============================================================
// SHARED HELPERS
// ============================================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) { element.textContent = Math.floor(target); clearInterval(counter); }
        else { element.textContent = Math.floor(start); }
    }, 16);
}

function addBackToTopButton() {
    if (document.querySelector('.back-to-top')) return;
    const btn = document.createElement('button');
    btn.innerHTML = '↑';
    btn.className = 'back-to-top';
    Object.assign(btn.style, {
        position: 'fixed', bottom: '100px', right: '30px',
        width: '50px', height: '50px',
        background: 'var(--accent-yellow, #FFD700)',
        border: '2px solid var(--primary-black, #000)',
        color: 'var(--primary-black, #000)', fontSize: '24px',
        fontWeight: 'bold', cursor: 'pointer',
        opacity: '0', visibility: 'hidden',
        transition: 'all 0.3s ease', zIndex: '999'
    });
    document.body.appendChild(btn);
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > 300) { btn.style.opacity = '1'; btn.style.visibility = 'visible'; }
        else { btn.style.opacity = '0'; btn.style.visibility = 'hidden'; }
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function addGlobalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight { from { transform: translateX(110%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
        @keyframes slideOutRight { from { transform: translateX(0); opacity: 1; } to { transform: translateX(110%); opacity: 0; } }
    `;
    document.head.appendChild(style);
}


// ============================================================
// BOOT — Initialize everything on DOMContentLoaded
// ============================================================

document.addEventListener('DOMContentLoaded', function () {
    console.log('NUSTRA INDOTEKNIC MANDIRI — main.js loaded');

    // Core
    setupGlobalEventListeners();
    setupErrorHandling();

    // Navigation & UI
    initializeNavigation();
    initializeWhatsAppWidget();
    addBackToTopButton();
    addGlobalStyles();

    // Animations & modals
    initializeAnimations();
    initializeLoadingAnimations();
    initializeImageModal();

    // Lucide icons
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Forms
    initializeContactForm();

    // Page-specific modules
    initializeBlog();
    initializeGallery();
    initializePortfolio();
    initializeProductCatalog();
    initializeTestimonials();
    initializeAboutPage();
    initializeServicesPage();

    // Staggered reveals
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length) addStaggeredReveal(serviceCards, 150);

    const portfolioItems = document.querySelectorAll('.portfolio-item');
    if (portfolioItems.length) addStaggeredReveal(portfolioItems, 100);

    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (testimonialCards.length) addStaggeredReveal(testimonialCards, 200);

    console.log('All modules initialized successfully');
});
