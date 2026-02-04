// Enhanced Products Data - 18 products with varied categories
const products = [
    // Dresses (6 items)
    {id: 1, name: "Pink Floral Dress", category: "dresses", price: 45.99, image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop", rating: 4.5},
    {id: 5, name: "Lace Summer Dress", category: "dresses", price: 52.99, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=500&fit=crop", rating: 4.8},
    {id: 8, name: "Flowy Midi Dress", category: "dresses", price: 48.99, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400&h=500&fit=crop", rating: 4.9},
    {id: 11, name: "Tie-Dye Dress", category: "dresses", price: 39.99, image: "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=400&h=500&fit=crop", rating: 4.5},
    {id: 14, name: "Maxi Floral Dress", category: "dresses", price: 58.99, image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop", rating: 4.7},
    {id: 17, name: "White Lace Dress", category: "dresses", price: 54.99, image: "https://images.unsplash.com/photo-1612833603922-5fde6108a289?w=400&h=500&fit=crop", rating: 4.6},
    
    // Tops (6 items)
    {id: 2, name: "Pastel Knit Top", category: "tops", price: 29.99, image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=500&fit=crop", rating: 5.0},
    {id: 6, name: "Bow Detail Top", category: "tops", price: 32.99, image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=400&h=500&fit=crop", rating: 4.3},
    {id: 9, name: "Ruffled Blouse", category: "tops", price: 38.99, image: "https://images.unsplash.com/photo-1564257577-4837f9a48bfc?w=400&h=500&fit=crop", rating: 4.4},
    {id: 12, name: "Pastel Cardigan", category: "tops", price: 44.99, image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=400&h=500&fit=crop", rating: 4.7},
    {id: 15, name: "Crop Sweater", category: "tops", price: 36.99, image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=500&fit=crop", rating: 4.2},
    {id: 18, name: "Striped Tee", category: "tops", price: 24.99, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop", rating: 4.6},
    
    // Accessories (4 items)
    {id: 3, name: "Cute Heart Bag", category: "accessories", price: 35.99, image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=400&h=500&fit=crop", rating: 4.0},
    {id: 7, name: "Pearl Necklace", category: "accessories", price: 22.99, image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop", rating: 4.6},
    {id: 10, name: "Crossbody Bag", category: "accessories", price: 42.99, image: "https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=400&h=500&fit=crop", rating: 4.2},
    {id: 16, name: "Pink Sunglasses", category: "accessories", price: 28.99, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=500&fit=crop", rating: 4.4},
    
    // Shoes (2 items)
    {id: 4, name: "Pink Sneakers", category: "shoes", price: 55.99, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop", rating: 4.7},
    {id: 13, name: "White Boots", category: "shoes", price: 68.99, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop", rating: 4.8}
];

let filtered = [...products];
let filters = {
    search: '', 
    category: 'all', 
    price: 'all',
    rating: 'all'
};

// Helper function
const $ = id => document.getElementById(id);

// Mobile Menu Functionality
function initMobileMenu() {
    const menuToggle = $('menuToggle');
    const navLinks = $('navLinks');
    const closeMenu = $('closeMenu');
    const menuOverlay = $('menuOverlay');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.add('active');
            menuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    function closeMenuFunc() {
        navLinks.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (closeMenu) {
        closeMenu.addEventListener('click', closeMenuFunc);
    }
    
    if (menuOverlay) {
        menuOverlay.addEventListener('click', closeMenuFunc);
    }
    
    // Close menu when clicking a link
    const navLinksItems = navLinks?.querySelectorAll('a');
    navLinksItems?.forEach(link => {
        link.addEventListener('click', closeMenuFunc);
    });
}

// Mobile Filter Sidebar
function initFilterSidebar() {
    const filterToggle = $('filterToggle');
    const filtersSidebar = $('filtersSidebar');
    const menuOverlay = $('menuOverlay');
    
    if (filterToggle && filtersSidebar) {
        filterToggle.addEventListener('click', () => {
            filtersSidebar.classList.add('active');
            menuOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
        
        menuOverlay.addEventListener('click', () => {
            filtersSidebar.classList.remove('active');
        });
    }
}

// Render Products
function render() {
    const grid = $('productGrid');
    if (!grid) return;

    if (filtered.length === 0) {
        grid.style.display = 'none';
        $('noResults').style.display = 'block';
        $('productsCount').textContent = '0';
        return;
    }

    grid.style.display = 'grid';
    $('noResults').style.display = 'none';
    $('productsCount').textContent = filtered.length;

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="product-image">
                <img src="${p.image}" alt="${p.name}">
                ${getBadge(p)}
                <div class="product-actions">
                    <button class="btn-icon" onclick="like(${p.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <h3>${p.name}</h3>
                <div class="product-rating">
                    ${getStars(p.rating)}
                    <span>(${p.rating})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${p.price.toFixed(2)}</span>
                    ${getOriginalPrice(p)}
                </div>
                <button class="btn-cart" onclick="addCart(${p.id})">Add to Bag</button>
            </div>
        </div>
    `).join('');
}

// Get product badge
function getBadge(product) {
    if (product.id <= 3) return '<div class="product-badge">New</div>';
    if (product.price < 30) return '<div class="product-badge sale">Sale</div>';
    if (product.rating >= 4.8) return '<div class="product-badge hot">Hot</div>';
    return '';
}

// Get star rating HTML
function getStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '<i class="fas fa-star"></i>'.repeat(fullStars);
    if (hasHalfStar) stars += '<i class="fas fa-star-half-alt"></i>';
    const emptyStars = 5 - Math.ceil(rating);
    stars += '<i class="far fa-star"></i>'.repeat(emptyStars);
    return stars;
}

// Get original price if on sale
function getOriginalPrice(product) {
    if (product.price < 30 && product.id > 3) {
        const original = (product.price * 1.4).toFixed(2);
        return `<span class="original-price">$${original}</span>`;
    }
    return '';
}

// Apply Filters
function applyFilters() {
    filtered = products.filter(p => {
        // Search filter
        const matchSearch = filters.search === '' || 
            p.name.toLowerCase().includes(filters.search.toLowerCase());
        
        // Category filter
        const matchCat = filters.category === 'all' || p.category === filters.category;
        
        // Price filter
        let matchPrice = true;
        if (filters.price !== 'all') {
            const [min, max] = filters.price.split('-').map(Number);
            matchPrice = p.price >= min && p.price <= max;
        }
        
        // Rating filter
        let matchRating = true;
        if (filters.rating !== 'all') {
            const minRating = parseFloat(filters.rating);
            matchRating = p.rating >= minRating;
        }
        
        return matchSearch && matchCat && matchPrice && matchRating;
    });
    
    sort();
    render();
}

// Sort Products
function sort() {
    const val = $('sortSelect')?.value || 'featured';
    
    switch(val) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filtered.sort((a, b) => b.rating - a.rating);
            break;
        default: // featured
            filtered.sort((a, b) => a.id - b.id);
    }
}

// Add to Cart
function addCart(id) {
    const p = products.find(p => p.id === id);
    if (p) {
        alert(`Added "${p.name}" to your bag! 💕`);
        updateCartCount(1);
    }
}

// Add to Wishlist
function like(id) {
    const p = products.find(p => p.id === id);
    if (p) {
        alert(`Added "${p.name}" to wishlist! 💖`);
    }
}

// Update cart count
function updateCartCount(increment) {
    document.querySelectorAll('.cart-count').forEach(c => {
        const currentCount = parseInt(c.textContent) || 0;
        c.textContent = currentCount + increment;
    });
}

// Event Listeners
function initEventListeners() {
    // Search input
    const searchInput = $('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filters.search = e.target.value;
            applyFilters();
        });
    }

    // Sort select
    const sortSelect = $('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            sort();
            render();
        });
    }

    // Reset filters
    const resetBtn = $('resetFilters');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            // Reset search input
            if (searchInput) searchInput.value = '';
            
            // Reset category radios
            document.querySelectorAll('input[name="category"]').forEach(r => {
                r.checked = r.value === 'all';
            });
            
            // Reset price radios
            document.querySelectorAll('input[name="price"]').forEach(r => {
                r.checked = r.value === 'all';
            });
            
            // Reset rating radios
            document.querySelectorAll('input[name="rating"]').forEach(r => {
                r.checked = r.value === 'all';
            });
            
            // Reset sort
            if (sortSelect) sortSelect.value = 'featured';
            
            // Reset filters object
            filters = {search: '', category: 'all', price: 'all', rating: 'all'};
            
            applyFilters();
        });
    }

    // Category filter
    document.querySelectorAll('input[name="category"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            filters.category = e.target.value;
            applyFilters();
        });
    });

    // Price filter
    document.querySelectorAll('input[name="price"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            filters.price = e.target.value;
            applyFilters();
        });
    });

    // Rating filter
    document.querySelectorAll('input[name="rating"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            filters.rating = e.target.value;
            applyFilters();
        });
    });
}

// Contact Form
function initContactForm() {
    const contactForm = $('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const firstName = $('firstName').value.trim();
            const lastName = $('lastName').value.trim();
            const email = $('email').value.trim();
            const subject = $('subject').value;
            const message = $('message').value.trim();
            
            if (!firstName || !lastName || !email || !subject || !message) {
                showMsg('Please fill all required fields ✨', 'error');
                return;
            }
            
            // Simulate form submission
            setTimeout(() => {
                showMsg('Thank you! We\'ll get back to you soon 💕', 'success');
                contactForm.reset();
            }, 500);
        });
    }
}

function showMsg(msg, type) {
    const el = $('formMessage');
    if (!el) return;
    
    el.textContent = msg;
    el.className = `form-message ${type}`;
    el.style.display = 'block';
    
    setTimeout(() => {
        el.style.display = 'none';
    }, 5000);
}

// Newsletter Forms
function initNewsletterForms() {
    document.querySelectorAll('.newsletter-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing! 💕');
            form.reset();
        });
    });
}

// Initialize URL Parameters
function initURLParams() {
    if ($('productGrid')) {
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        
        if (category && ['dresses', 'tops', 'accessories', 'shoes'].includes(category)) {
            // Set the filter
            filters.category = category;
            
            // Check the corresponding radio button
            const radio = document.querySelector(`input[name="category"][value="${category}"]`);
            if (radio) {
                radio.checked = true;
            }
            
            // Apply filters to show filtered products
            applyFilters();
        } else {
            // Just render all products
            render();
        }
    }
}

// Smooth Scroll for Anchor Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Initialize Everything on DOM Load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize filter sidebar
    initFilterSidebar();
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize newsletter forms
    initNewsletterForms();
    
    // Initialize URL parameters
    initURLParams();
    
    // Initialize smooth scroll
    initSmoothScroll();
});

// Handle window resize
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        // Close mobile menus on resize to desktop
        if (window.innerWidth > 768) {
            const navLinks = $('navLinks');
            const filtersSidebar = $('filtersSidebar');
            const menuOverlay = $('menuOverlay');
            
            navLinks?.classList.remove('active');
            filtersSidebar?.classList.remove('active');
            menuOverlay?.classList.remove('active');
            document.body.style.overflow = '';
        }
    }, 250);
});