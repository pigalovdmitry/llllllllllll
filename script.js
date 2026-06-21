// ===== DROPDOWN MEN =====
const menLink = document.getElementById('menLink');
const mensDropdown = document.getElementById('mensDropdown');

if (menLink && mensDropdown) {
    menLink.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        if (window.innerWidth <= 768) {
            mensDropdown.classList.toggle('mobile-open');
        }
    });
    
    // Закрытие при клике вне меню
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown-trigger')) {
            mensDropdown.classList.remove('mobile-open');
        }
    });
}
// ===== ПОИСК =====
const searchBtn = document.getElementById('searchBtn');
const searchOverlay = document.getElementById('searchOverlay');
const searchCancel = document.getElementById('searchCancel');
const searchInput = document.getElementById('searchInput');

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput.focus(), 100);
    });
}

if (searchCancel) {
    searchCancel.addEventListener('click', closeSearch);
}

function closeSearch() {
    searchOverlay.classList.remove('active');
    document.body.style.overflow = '';
    if (searchInput) searchInput.value = '';
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        closeSearch();
    }
});

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (query.length > 2) {
            console.log('Searching:', query);
        }
    });
}

document.querySelectorAll('.category-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const name = item.querySelector('span').textContent;
        showNotification('Browsing: ' + name);
        closeSearch();
    });
});

// ===== МОБИЛЬНОЕ МЕНЮ =====
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// ===== СЛАЙДЕР ТОВАРОВ =====
const productsContainer = document.getElementById('productsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

if (nextBtn && productsContainer) {
    nextBtn.addEventListener('click', () => {
        productsContainer.scrollBy({ left: 300, behavior: 'smooth' });
    });
}

if (prevBtn && productsContainer) {
    prevBtn.addEventListener('click', () => {
        productsContainer.scrollBy({ left: -300, behavior: 'smooth' });
    });
}

// ===== КОРЗИНА =====
let cartCount = 0;
const cartCountEl = document.getElementById('cartCount');
const cartBtn = document.getElementById('cartBtn');

document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        cartCount++;
        if (cartCountEl) {
            cartCountEl.textContent = cartCount;
            cartCountEl.style.transform = 'scale(1.4)';
            setTimeout(() => cartCountEl.style.transform = 'scale(1)', 200);
        }
        showNotification('Item added to cart!');
    });
});

if (cartBtn) {
    cartBtn.addEventListener('click', () => {
        showNotification('Cart: ' + cartCount + ' items');
    });
}

// ===== УВЕДОМЛЕНИЯ =====
function showNotification(message) {
    const notif = document.getElementById('notification');
    if (notif) {
        notif.textContent = message;
        notif.classList.add('show');
        
        setTimeout(() => {
            notif.classList.remove('show');
        }, 2500);
    }
}

// ===== HERO КНОПКА =====
const heroBtn = document.getElementById('heroBtn');
if (heroBtn) {
    heroBtn.addEventListener('click', () => {
        const favorites = document.querySelector('.favorites');
        if (favorites) {
            favorites.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// ===== ПОДПИСКА =====
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail');
        if (email && email.value && email.value.includes('@')) {
            showNotification('Thank you for subscribing!');
            email.value = '';
        } else {
            showNotification('Please enter a valid email');
        }
    });
}

// ===== АНИМАЦИЯ ПРИ СКРОЛЛЕ =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.category-card, .featured-card, .product-card, .dual-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===== ЭФФЕКТ ШАПКИ =====
const navbar = document.getElementById('navbar');
if (navbar) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

// ===== КЛИК ПО КАТЕГОРИЯМ =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const name = card.querySelector('h3').textContent;
        showNotification('Browsing: ' + name);
    });
});

// ===== НАВИГАЦИЯ =====
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

console.log('✅ Everlane site loaded successfully!');