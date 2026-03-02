document.addEventListener('DOMContentLoaded', () => {
    // === Mobile Navigation Toggle ===
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileCloseBtn = document.querySelector('.mobile-close-btn');
    const mobileNavPanel = document.querySelector('.mobile-nav-panel');
    const navBackdrop = document.querySelector('.nav-backdrop');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-list a');

    function openMobileMenu() {
        mobileNavPanel.classList.add('open');
        navBackdrop.classList.add('visible');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeMobileMenu() {
        mobileNavPanel.classList.remove('open');
        navBackdrop.classList.remove('visible');
        document.body.style.overflow = '';
    }

    if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileMenu);
    if (mobileCloseBtn) mobileCloseBtn.addEventListener('click', closeMobileMenu);
    if (navBackdrop) navBackdrop.addEventListener('click', closeMobileMenu);

    // Close mobile menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // === Search Toggle ===
    const searchToggleBtn = document.querySelector('.search-toggle');
    const searchBox = document.querySelector('.search-box');
    const searchInput = document.querySelector('.search-input');

    if (searchToggleBtn && searchBox) {
        searchToggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            searchBox.classList.toggle('active');
            if (searchBox.classList.contains('active')) {
                setTimeout(() => searchInput.focus(), 100);
            }
        });

        // Close search when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchBox.contains(e.target) && !searchToggleBtn.contains(e.target)) {
                searchBox.classList.remove('active');
            }
        });

        // Prevent closing when clicking inside search box
        searchBox.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // === Sticky Header Effect ===
    const header = document.querySelector('.header');
    let lastScrollItem = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add subtle shadow when not at top
        if (currentScroll > 50) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.05)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScrollItem = currentScroll;
    });

    // === Smooth Scrolling for anchor links ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const getAttribute = this.getAttribute('href');
            if (getAttribute !== '#') {
                e.preventDefault();
                const target = document.querySelector(getAttribute);
                if (target) {
                    const headerOffset = 80; // height of fixed header
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // === Simple Add to Cart Interaction ===
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartCountEl = document.querySelector('.cart-count');
    let cartCount = 0;

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            cartCount++;
            if (cartCountEl) {
                cartCountEl.textContent = cartCount;
                // Add a little pop animation
                cartCountEl.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    cartCountEl.style.transform = 'scale(1)';
                }, 200);
            }

            // Just visual feedback for the button
            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.backgroundColor = 'var(--color-primary)';
            this.style.color = 'var(--color-bg-white)';

            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
                this.style.color = '';
            }, 1000);
        });
    });

    // === Scroll Animations ===
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(element => {
        observer.observe(element);
    });
});
