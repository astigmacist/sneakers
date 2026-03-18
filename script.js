import { products, categories, brands, genders } from './data.js';
import { translations } from './translations.js';

// Main State
let currentLang = localStorage.getItem('lang') || 'en';
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
let filteredProducts = [...products];
let activeFilters = { gender: [], brand: [], category: [], price: 300, search: '' };
let currentQty = 1;
let selectedSize = null;
let selectedColor = null;

// DOM Elements (re-selected to ensure they exist)
const getEl = (id) => document.getElementById(id);
const qS = (selector) => document.querySelector(selector);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(currentLang);
    updateCounts();
    if (getEl('featured-products')) renderFeaturedProducts();
    if (getEl('catalog-grid')) {
        initCatalog();
        applyFiltersFromURL();
    }
    if (getEl('detail-name')) initProductDetail();
    if (getEl('cart-items-container')) renderCart();
    if (getEl('wishlist-grid')) renderWishlist();
    
    initEventListeners();
    initLangSwitcher();
});

// Localization Functions
function initLangSwitcher() {
    const btns = document.querySelectorAll('.lang-btn');
    btns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === currentLang);
        btn.addEventListener('click', () => {
            currentLang = btn.dataset.lang;
            localStorage.setItem('lang', currentLang);
            applyLanguage(currentLang);
            btns.forEach(b => b.classList.toggle('active', b === btn));
            
            // Re-render components that might have translated strings
            if (getEl('featured-products')) renderFeaturedProducts();
            if (getEl('catalog-grid')) renderCatalog();
            if (getEl('detail-name')) {
                const params = new URLSearchParams(window.location.search);
                const id = parseInt(params.get('id'));
                const product = products.find(p => p.id === id);
                if (product) renderProductInfo(product);
            }
            if (getEl('cart-items-container')) renderCart();
            if (getEl('wishlist-grid')) renderWishlist();
        });
    });
}

function applyLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.dataset.i18n;
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });

    // Handle placeholders
    const inputs = document.querySelectorAll('[data-i18n-placeholder]');
    inputs.forEach(input => {
        const key = input.dataset.i18nPlaceholder;
        if (translations[lang] && translations[lang][key]) {
            input.placeholder = translations[lang][key];
        }
    });
}

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || key;
}

// Cart Rendering
function renderCart() {
    const container = getEl('cart-items-container');
    const wrapper = getEl('cart-content-wrapper');
    const empty = getEl('empty-cart');

    if (cart.length === 0) {
        wrapper.classList.add('hidden');
        empty.classList.remove('hidden');
        return;
    }

    wrapper.classList.remove('hidden');
    empty.classList.add('hidden');

    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>Size: ${item.size || 'N/A'} | Color: <span style="display:inline-block; width:12px; height:12px; border-radius:50%; background:${item.selectedColor || '#eee'}"></span></p>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
                </div>
            </div>
            <div class="cart-item-price">$${item.price * item.quantity}</div>
            <button class="remove-btn" onclick="removeFromCart(${index})"><i class="fas fa-trash"></i></button>
        </div>
    `).join('');

    updateSummary();
}

window.updateCartQty = (index, delta) => {
    cart[index].quantity = Math.max(1, cart[index].quantity + delta);
    saveCart();
    renderCart();
};

window.removeFromCart = (index) => {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    showToast('Item removed from cart');
};

function updateSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 150 || subtotal === 0 ? 0 : 15;
    
    if (getEl('subtotal-val')) getEl('subtotal-val').textContent = `$${subtotal}`;
    if (getEl('shipping-val')) getEl('shipping-val').textContent = shipping === 0 ? 'FREE' : `$${shipping}`;
    if (getEl('total-val')) getEl('total-val').textContent = `$${subtotal + shipping}`;
}

window.mockCheckout = () => {
    showToast('Redirecting to checkout... (Demo only)');
    setTimeout(() => {
        alert('Thank you for your order! This is a demo checkout process.');
        cart = [];
        saveCart();
        window.location.href = 'index.html';
    }, 1500);
};

// Wishlist Rendering
function renderWishlist() {
    const grid = getEl('wishlist-grid');
    const empty = getEl('empty-wishlist');

    if (wishlist.length === 0) {
        grid.innerHTML = '';
        empty.classList.remove('hidden');
        return;
    }

    empty.classList.add('hidden');
    grid.innerHTML = wishlist.map(p => createProductCard(p)).join('');
}

// Product Detail Functions
function initProductDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const product = products.find(p => p.id === id);

    if (!product) {
        window.location.href = 'catalog.html';
        return;
    }

    renderProductInfo(product);
    renderRelated(product);
    
    const addBtn = getEl('add-to-cart-btn') || getEl('add-to-cart');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            if (!selectedSize) {
                showToast('toast_select_size');
                return;
            }
            addToCart(product.id, currentQty, selectedSize, selectedColor);
        });
    }

    const wishBtn = getEl('add-to-wishlist-btn');
    if (wishBtn) {
        wishBtn.addEventListener('click', () => {
            toggleWishlist(product.id);
        });
    }
}

function renderProductInfo(p) {
    document.getElementById('breadcrumb-name').textContent = p.name;
    document.getElementById('detail-name').textContent = p.name;
    document.getElementById('detail-brand').textContent = p.brand;
    document.getElementById('detail-price').textContent = `$${p.price}`;
    document.getElementById('detail-rating-val').textContent = p.rating;
    document.getElementById('detail-desc').textContent = p.description;
    document.getElementById('detail-cat').textContent = p.category;
    document.getElementById('detail-gender').textContent = p.gender;
    document.getElementById('main-img').src = p.image;

    if (p.oldPrice) {
        document.getElementById('detail-old-price').textContent = `$${p.oldPrice}`;
    }

    // Stars
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        starsHtml += `<i class="${i <= Math.floor(p.rating) ? 'fas' : 'far'} fa-star"></i>`;
    }
    document.getElementById('detail-stars').innerHTML = starsHtml;

    // Thumbnails
    const thumbs = [p.image, ...(p.images || [])];
    document.getElementById('thumb-container').innerHTML = thumbs.map((img, i) => `
        <img class="thumb-item ${i === 0 ? 'active' : ''}" src="${img}" onclick="changeMainImg(event, '${img}')">
    `).join('');

    // Sizes
    document.getElementById('detail-sizes').innerHTML = p.sizes.map(size => `
        <button class="size-btn" onclick="selectSize(event, ${size})">${size}</button>
    `).join('');

    // Colors
    document.getElementById('detail-colors').innerHTML = p.colors.map(color => `
        <button class="color-btn" style="background: ${color}" onclick="selectColor(event, '${color}')"></button>
    `).join('');
}

window.changeMainImg = (e, img) => {
    document.getElementById('main-img').src = img;
    document.querySelectorAll('.thumb-item').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
};

window.selectSize = (e, size) => {
    selectedSize = size;
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
};

window.selectColor = (e, color) => {
    selectedColor = color;
    document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
};

window.changeQty = (delta) => {
    currentQty = Math.max(1, currentQty + delta);
    document.getElementById('qty-val').textContent = currentQty;
};

function renderRelated(p) {
    const related = products.filter(item => item.category === p.category && item.id !== p.id).slice(0, 4);
    document.getElementById('related-grid').innerHTML = related.map(prod => createProductCard(prod)).join('');
}

// Home Page Functions
function renderFeaturedProducts() {
    const featured = products.slice(0, 8);
    const container = getEl('featured-products');
    if (container) {
        container.innerHTML = featured.map(product => createProductCard(product)).join('');
    }
}

// Catalog Functions
function initCatalog() {
    renderFilterGroup('filter-gender', genders, 'gender');
    renderFilterGroup('filter-brand', brands, 'brand');
    renderFilterGroup('filter-category', categories, 'category');
    
    const slider = getEl('price-slider') || getEl('price-range');
    const priceVal = getEl('price-value') || getEl('price-val');
    if (slider) {
        slider.addEventListener('input', (e) => {
            const val = e.target.value;
            if (priceVal) priceVal.textContent = `$${val}`;
            activeFilters.price = parseInt(val);
            applyFilters();
        });
    }

    const searchInput = getEl('catalog-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            activeFilters.search = e.target.value.toLowerCase();
            applyFilters();
        });
    }

    const sortSelect = getEl('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            sortProducts(e.target.value);
        });
    }

    const resetBtn = getEl('reset-filters');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }

    applyFilters();
}

function renderFilterGroup(containerId, items, type) {
    const container = getEl(containerId);
    if (!container) return;
    
    container.innerHTML = items.filter(item => item !== 'All').map(item => `
        <label class="filter-checkbox">
            <input type="checkbox" value="${item}" data-type="${type}">
            <span>${t(item.toLowerCase())}</span>
        </label>
    `).join('');
}

window.toggleFilter = (e, type) => {
    const val = e.target.value;
    if (e.target.checked) {
        activeFilters[type].push(val);
    } else {
        activeFilters[type] = activeFilters[type].filter(v => v !== val);
    }
    applyFilters();
};

function applyFilters() {
    filteredProducts = products.filter(p => {
        const matchGender = activeFilters.gender.length === 0 || activeFilters.gender.includes(p.gender);
        const matchBrand = activeFilters.brand.length === 0 || activeFilters.brand.includes(p.brand);
        const matchCategory = activeFilters.category.length === 0 || activeFilters.category.includes(p.category);
        const matchPrice = p.price <= activeFilters.price;
        const matchSearch = p.name.toLowerCase().includes(activeFilters.search) || 
                            p.brand.toLowerCase().includes(activeFilters.search);
        
        return matchGender && matchBrand && matchCategory && matchPrice && matchSearch;
    });

    renderCatalog();
}

function sortProducts(criteria) {
    if (criteria === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (criteria === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (criteria === 'newest') {
        filteredProducts.sort((a, b) => b.id - a.id);
    } else {
        // default/popular
        filteredProducts.sort((a, b) => (b.badge === 'Popular' ? 1 : 0) - (a.badge === 'Popular' ? 1 : 0));
    }
    renderCatalog();
}

function renderCatalog() {
    const container = getEl('catalog-grid');
    const empty = getEl('empty-catalog') || getEl('empty-state');
    const count = getEl('results-count');

    if (!container) return;

    if (filteredProducts.length === 0) {
        container.innerHTML = '';
        if (empty) empty.classList.remove('hidden');
    } else {
        if (empty) empty.classList.add('hidden');
        container.innerHTML = filteredProducts.map(p => createProductCard(p)).join('');
    }
    if (count) count.textContent = filteredProducts.length;
}

function resetFilters() {
    activeFilters = { gender: [], brand: [], category: [], price: 300, search: '' };
    document.querySelectorAll('.filter-item input').forEach(input => input.checked = false);
    document.getElementById('price-slider').value = 300;
    document.getElementById('price-value').textContent = '$300';
    document.getElementById('catalog-search').value = '';
    applyFilters();
}

function applyFiltersFromURL() {
    const params = new URLSearchParams(window.location.search);
    const gender = params.get('gender');
    const category = params.get('category');
    const badge = params.get('badge');

    if (gender) {
        activeFilters.gender.push(gender);
        const checkbox = document.querySelector(`input[name="gender"][value="${gender}"]`);
        if (checkbox) checkbox.checked = true;
    }
    if (category) {
        activeFilters.category.push(category);
        const checkbox = document.querySelector(`input[name="category"][value="${category}"]`);
        if (checkbox) checkbox.checked = true;
    }
    if (badge) {
        filteredProducts = products.filter(p => p.badge === badge);
        renderCatalog();
        return;
    }
    applyFilters();
}

// Common Functions
function createProductCard(p) {
    const isWishlisted = wishlist.some(item => item.id === p.id);
    const badgeText = p.badge ? t(p.badge.toLowerCase()) : '';
    
    return `
        <div class="product-card">
            ${p.badge ? `<span class="badge ${p.badge.toLowerCase()}">${badgeText}</span>` : ''}
            <div class="product-img">
                <img src="${p.image}" alt="${p.name}">
                <div class="product-actions">
                    <button class="action-btn" onclick="addToCart(${p.id})"><i class="fas fa-shopping-bag"></i></button>
                    <button class="action-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${p.id})">
                        <i class="${isWishlisted ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                    <a href="product.html?id=${p.id}" class="action-btn"><i class="fas fa-eye"></i></a>
                </div>
            </div>
            <div class="product-info">
                <p class="brand">${p.brand}</p>
                <h3 class="name">${p.name}</h3>
                <div class="price">
                    <span class="current">$${p.price}</span>
                    ${p.oldPrice ? `<span class="old">$${p.oldPrice}</span>` : ''}
                </div>
            </div>
        </div>
    `;
}

// Logic functions
window.addToCart = (id, qty = 1, size = null, color = null) => {
    const product = products.find(p => p.id === id);
    const existing = cart.find(item => item.id === id && item.size === size);
    
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({ ...product, quantity: qty, size: size, selectedColor: color });
    }
    
    saveCart();
    showToast(`${product.name} added to cart!`);
};

window.toggleWishlist = (id) => {
    const index = wishlist.findIndex(item => item.id === id);
    const product = products.find(p => p.id === id);
    
    if (index === -1) {
        wishlist.push(product);
        showToast(`Added to favorites!`);
    } else {
        wishlist.splice(index, 1);
        showToast(`Removed from favorites`);
    }
    
    saveWishlist();
    if (getEl('featured-products')) renderFeaturedProducts();
    if (getEl('catalog-grid')) renderCatalog();
    if (getEl('wishlist-grid')) renderWishlist();
};

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCounts();
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateCounts();
}

function updateCounts() {
    const cCount = getEl('cart-count');
    const wCount = getEl('wishlist-count');
    if (cCount) cCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (wCount) wCount.textContent = wishlist.length;
}

function showToast(messageKey, isLiteral = false) {
    const message = isLiteral ? messageKey : t(messageKey);
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function initEventListeners() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            alert('Mobile menu toggled! (Demo Sidebar)');
        });
    }

    const contactForm = getEl('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Message sent successfully!');
            contactForm.reset();
        });
    }
    
    // Search trigger
    const searchTrigger = document.querySelector('.search-trigger');
    if (searchTrigger) {
        searchTrigger.addEventListener('click', () => {
            const query = prompt('Search for sneakers:');
            if (query) {
                window.location.href = `catalog.html?search=${query}`;
            }
        });
    }
}
