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

    // === Cart Logic ===
    const cartBtn = document.querySelector('.cart-btn');
    const cartSidebar = document.querySelector('.cart-sidebar');
    const cartCloseBtn = document.querySelector('.cart-close-btn');
    const cartBackdrop = document.querySelector('.cart-backdrop');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartCountEl = document.querySelector('.cart-count');
    const totalAmountEl = document.querySelector('.total-amount');
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const checkoutBtn = document.querySelector('.checkout-btn');

    let cart = JSON.parse(localStorage.getItem('naeem_traders_cart')) || [];

    function updateCartUI() {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartCountEl) cartCountEl.textContent = totalItems;

        if (cartItemsContainer) {
            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Your cart is empty</div>';
            } else {
                cartItemsContainer.innerHTML = cart.map((item, index) => `
                    <div class="cart-item">
                        <div class="cart-item-details">
                            <h4 class="cart-item-name">${item.name}</h4>
                            <p class="cart-item-price">Rs. ${item.price} x ${item.quantity}</p>
                        </div>
                        <div class="cart-item-actions">
                            <div class="quantity-controls">
                                <button class="quantity-btn" onclick="updateQuantity(${index}, -1)"><i class="ph ph-minus"></i></button>
                                <span class="item-quantity">${item.quantity}</span>
                                <button class="quantity-btn" onclick="updateQuantity(${index}, 1)"><i class="ph ph-plus"></i></button>
                            </div>
                            <button class="remove-item-btn" onclick="removeItem(${index})"><i class="ph ph-trash"></i></button>
                        </div>
                    </div>
                `).join('');
            }
        }

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        if (totalAmountEl) totalAmountEl.textContent = `Rs. ${total.toLocaleString()}`;

        localStorage.setItem('naeem_traders_cart', JSON.stringify(cart));
    }

    window.updateQuantity = function (index, change) {
        cart[index].quantity += change;
        if (cart[index].quantity <= 0) cart.splice(index, 1);
        updateCartUI();
    };

    window.removeItem = function (index) {
        cart.splice(index, 1);
        updateCartUI();
    };

    function openCart() {
        cartSidebar.classList.add('open');
        cartBackdrop.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeCart() {
        cartSidebar.classList.remove('open');
        cartBackdrop.classList.remove('visible');
        document.body.style.overflow = '';
    }

    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCart);

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const name = this.getAttribute('data-name');
            const price = parseInt(this.getAttribute('data-price'));

            if (!name || isNaN(price)) return;

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            updateCartUI();

            if (cartCountEl) {
                cartCountEl.style.transform = 'scale(1.3)';
                setTimeout(() => cartCountEl.style.transform = 'scale(1)', 200);
            }

            const originalText = this.textContent;
            this.textContent = 'Added!';
            this.style.backgroundColor = 'var(--color-primary)';
            setTimeout(() => {
                this.textContent = originalText;
                this.style.backgroundColor = '';
            }, 1000);

            openCart();
        });
    });

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) return;

            let message = "Assalam-o-Alaikum Naeem Traders, I want to order:\n\n";
            cart.forEach(item => {
                message += `- ${item.name} (x${item.quantity}): Rs. ${item.price * item.quantity}\n`;
            });
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            message += `\n*Total: Rs. ${total.toLocaleString()}*`;

            const whatsappUrl = `https://wa.me/923337631163?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        });
    }

    updateCartUI();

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
