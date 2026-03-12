// Initial Mock Data (Fallback if LS is empty)
const initialProducts = [
    { id: 1, name: "Dutch Truffle Cake", category: "Cake", price: 850, weight: "500g", imageUrl: "https://placehold.co/400x400/333/fff?text=Dutch+Truffle", dietary: "Veg", isBestseller: true },
    { id: 2, name: "Fresh Fruit Pastry", category: "Pastry", price: 150, weight: "1pc", imageUrl: "https://placehold.co/400x400/eee/333?text=Fruit+Pastry", dietary: "Veg", isBestseller: false },
    { id: 3, name: "Walnut Brownie", category: "Brownie", price: 120, weight: "1pc", imageUrl: "https://placehold.co/400x400/5c3a21/fff?text=Brownie", dietary: "Eggless", isBestseller: true },
    { id: 4, name: "Chicken Puff", category: "Savoury", price: 90, weight: "1pc", imageUrl: "https://placehold.co/400x400/f5deb3/333?text=Puff", dietary: "Non-Veg", isBestseller: false },
    { id: 5, name: "Red Velvet Cake", category: "Cake", price: 900, weight: "500g", imageUrl: "https://placehold.co/400x400/990000/fff?text=Red+Velvet", dietary: "Veg", isBestseller: false },
    { id: 6, name: "Assorted Cookie Box", category: "Gifting", price: 550, weight: "300g", imageUrl: "https://placehold.co/400x400/d4af37/fff?text=Cookies", dietary: "Eggless", isBestseller: true },
    { id: 7, name: "Hazelnut Crunch", category: "Cake", price: 950, weight: "500g", imageUrl: "https://placehold.co/400x400/654321/fff?text=Hazelnut", dietary: "Veg", isBestseller: true },
    { id: 8, name: "Blueberry Cheesecake", category: "Pastry", price: 180, weight: "1pc", imageUrl: "https://placehold.co/400x400/4b0082/fff?text=Cheesecake", dietary: "Veg", isBestseller: false },
    { id: 9, name: "Festive Hamper", category: "Gifting", price: 1200, weight: "Set", imageUrl: "https://placehold.co/400x400/ff9900/fff?text=Hamper", dietary: "Veg", isBestseller: true },
    { id: 10, name: "Macaron Box (6pc)", category: "Gifting", price: 450, weight: "Box", imageUrl: "https://placehold.co/400x400/ff69b4/fff?text=Macarons", dietary: "Eggless", isBestseller: false },
    { id: 11, name: "Chocolate Truffle Box", category: "Gifting", price: 350, weight: "200g", imageUrl: "https://placehold.co/400x400/000/fff?text=Truffles", dietary: "Veg", isBestseller: false },
    { id: 12, name: "Veg Cheese Burger", category: "Savoury", price: 110, weight: "1pc", imageUrl: "https://placehold.co/400x400/008000/fff?text=Burger", dietary: "Veg", isBestseller: false }
];

// State Management
let products = JSON.parse(localStorage.getItem('products')) || initialProducts;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let reviews = JSON.parse(localStorage.getItem('reviews')) || [];
let currentCategory = 'all';

// Ensure data is in LS (Force update for new mock data version)
// Using a version flag to refresh data for the user
if (!localStorage.getItem('products') || !localStorage.getItem('data_v2')) {
    products = initialProducts;
    localStorage.setItem('products', JSON.stringify(products));
    localStorage.setItem('data_v2', 'true');
}

// DOM Elements
const productGrid = document.getElementById('product-grid');
const categoryItems = document.querySelectorAll('.category-list li');
const mobileCategorySelect = document.getElementById('mobile-category-select');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    checkLoginState();
    injectCartHTML();
    injectReviewModalHTML();
    updateCartUI();

    // Refresh products from LS in case Admin changed it
    products = JSON.parse(localStorage.getItem('products')) || initialProducts;

    if (productGrid) {
        renderProducts(products); // Use the synchronized products list
        setupEventListeners();
    }

    // Navbar Events
    setupNavbarEvents();
});

function setupNavbarEvents() {
    // Cart Toggle
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', (e) => {
            e.preventDefault();
            toggleCart();
        });
    }

    // Close Cart / Overlay
    const closeCartBtn = document.querySelector('.close-cart');
    const cartOverlay = document.querySelector('.cart-overlay');
    if (closeCartBtn && cartOverlay) {
        closeCartBtn.addEventListener('click', toggleCart);
        cartOverlay.addEventListener('click', (e) => {
            if (e.target === cartOverlay) toggleCart();
        });
    }

    const reviewOverlay = document.getElementById('review-overlay');
    const closeReview = document.getElementById('close-review');
    if (reviewOverlay && closeReview) {
        closeReview.addEventListener('click', () => reviewOverlay.classList.add('hidden'));
        reviewOverlay.addEventListener('click', (e) => {
            if (e.target === reviewOverlay) reviewOverlay.classList.add('hidden');
        });
    }
}

function checkLoginState() {
    const userToken = localStorage.getItem('user_token');
    const userUsername = localStorage.getItem('user_username');
    const adminToken = localStorage.getItem('admin_token');
    const adminUsername = localStorage.getItem('admin_username');
    
    const loginBtn = document.getElementById('login-btn');
    const navIcons = document.querySelector('.nav-icons');

    if (!navIcons) return;

    // Clear dynamic buttons first
    const dynamicButtons = navIcons.querySelectorAll('.dynamic-auth-btn');
    dynamicButtons.forEach(btn => btn.remove());

    let loggedInAny = false;

    // User session (Only show User identity on public pages)
    if (userToken && userUsername) {
        const profileLink = document.createElement('a');
        profileLink.href = 'profile.html';
        profileLink.className = 'dynamic-auth-btn';
        profileLink.id = 'dynamic-user-btn';
        profileLink.innerHTML = `<i class="fas fa-user-circle"></i> ${userUsername}`;
        profileLink.style.fontWeight = '600';
        navIcons.appendChild(profileLink);
        loggedInAny = true;
    }

    if (loginBtn) {
        // Login button is only for users on the main site
        loginBtn.href = 'login.html';
        if (userToken) {
            loginBtn.style.display = 'none';
        } else {
            loginBtn.style.display = 'inline-block';
            loginBtn.innerHTML = `<i class="fas fa-user"></i> Login`;
        }
    }
}

function setupEventListeners() {
    // Categories
    if (categoryItems.length > 0) {
        categoryItems.forEach(item => {
            item.addEventListener('click', () => {
                categoryItems.forEach(li => li.classList.remove('active'));
                item.classList.add('active');
                filterProducts(item.dataset.category);
            });
        });
    }

    if (mobileCategorySelect) {
        mobileCategorySelect.addEventListener('change', (e) => filterProducts(e.target.value));
    }

    // Product Grid Actions (Delegation)
    if (productGrid) {
        productGrid.addEventListener('click', (e) => {
            const target = e.target;
            if (target.classList.contains('btn-add')) {
                addToCart(parseInt(target.dataset.id));
            } else if (target.classList.contains('btn-review')) {
                openReviewModal(parseInt(target.dataset.id));
            } else if (target.closest('.view-reviews-link')) {
                e.preventDefault();
                const card = target.closest('.product-card');
                const reviewSection = card.querySelector('.product-reviews');
                reviewSection.classList.toggle('hidden');
            }
        });
    }
}

function filterProducts(category) {
    currentCategory = category;
    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

function renderProducts(list) {
    productGrid.innerHTML = '';
    if (list.length === 0) {
        productGrid.innerHTML = '<p class="no-products">No products found.</p>';
        return;
    }

    list.forEach(product => {
        // Filter approved reviews for this product
        const productReviews = reviews.filter(r => r.productId === product.id && r.status === 'Approved');

        // Calculate average rating
        let avgRating = 0;
        if (productReviews.length > 0) {
            avgRating = (productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1);
        }

        const card = document.createElement('div');
        card.classList.add('product-card');

        // Check dietary
        let badgeClass = '';
        if (product.dietary === 'Veg') badgeClass = 'veg';
        else if (product.dietary === 'Non-Veg') badgeClass = 'non-veg';
        else if (product.dietary === 'Eggless') badgeClass = 'eggless';

        card.innerHTML = `
            <div class="card-image">
                <img src="${product.imageUrl || product.image}" alt="${product.name}">
                <div class="dietary-badge ${badgeClass}" title="${product.dietary}"></div>
            </div>
            <div class="card-info">
                <div class="flex-between">
                     <h3>${product.name}</h3>
                     <span class="rating-badge"><i class="fas fa-star"></i> ${avgRating > 0 ? avgRating : '-'}</span>
                </div>
                <div class="card-meta">
                    <span>${product.weight}</span>
                    <span>${product.category}</span>
                </div>
                <div class="card-footer">
                    <span class="price">₹${product.price}</span>
                    <button class="btn-add" data-id="${product.id}">Add</button>
                </div>
                <div class="card-actions-secondary">
                    <button class="btn-review" data-id="${product.id}">Write Review</button>
                    ${productReviews.length > 0 ? `<a href="#" class="view-reviews-link">See ${productReviews.length} Reviews</a>` : ''}
                </div>
                <!-- Hidden Reviews Section -->
                <div class="product-reviews hidden">
                    ${productReviews.map(r => `
                        <div class="review-item">
                            <div class="review-header">
                                <span class="reviewer">${r.user}</span>
                                <span class="stars">${'★'.repeat(r.rating)}</span>
                            </div>
                            <p class="review-text">${r.comment}</p>
                            ${r.reply ? `<div class="admin-reply"><strong>Admin:</strong> ${r.reply}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// --- Cart Logic ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        renderCartItems();
        toggleCart();
    }
}

function updateCartUI() {
    const count = document.getElementById('cart-count');
    if (count) count.textContent = cart.length;
}

function injectCartHTML() {
    const existing = document.querySelector('.cart-overlay');
    if (existing) return;

    const cartHTML = `
        <div class="cart-overlay">
            <div class="cart-sidebar">
                <div class="cart-header">
                    <h3>Your Cart</h3>
                    <span class="close-cart"><i class="fas fa-times"></i></span>
                </div>
                <div class="cart-items"></div>
                <div class="cart-footer">
                    <div class="cart-total"><span>Total:</span><span id="cart-total-price">₹0</span></div>
                    <button class="btn-checkout" onclick="checkout()">Proceed to Checkout</button>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', cartHTML);
}

function toggleCart() {
    const overlay = document.querySelector('.cart-overlay');
    const sidebar = document.querySelector('.cart-sidebar');
    if (overlay && sidebar) {
        overlay.classList.toggle('open');
        sidebar.classList.toggle('open');
        if (overlay.classList.contains('open')) renderCartItems();
    }
}

function renderCartItems() {
    const container = document.querySelector('.cart-items');
    const totalEl = document.getElementById('cart-total-price');
    container.innerHTML = '';

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        totalEl.textContent = '₹0';
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += parseInt(item.price);
        container.innerHTML += `
            <div class="cart-item">
                <img src="${item.imageUrl || item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <p>₹${item.price}</p>
                    <div class="cart-item-actions">
                         <button class="btn-remove" onclick="removeFromCart(${index})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });
    totalEl.textContent = `₹${total}`;
}

window.removeFromCart = function (index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartUI();
    renderCartItems();
};

window.checkout = function () {
    if (cart.length === 0) return alert("Cart is empty!");
    if (!localStorage.getItem('user_token')) {
        alert("Please login first.");
        window.location.href = 'login.html';
        return;
    }

    // Create Order
    const user = localStorage.getItem('user_username') || "Guest";
    const total = document.getElementById('cart-total-price').textContent.replace('₹', '');

    // Simulate Payment Gateway
    const paymentSuccess = Math.random() > 0.1; // 90% success
    const status = paymentSuccess ? "Success" : "Failed";

    const newOrder = {
        id: "ORD-" + Date.now(),
        customer: user,
        items: cart.map(i => i.name).join(', '),
        total: total,
        status: status,
        date: new Date().toLocaleDateString()
    };

    // Save Order for Admin
    orders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));

    if (paymentSuccess) {
        alert(`Payment Successful! Order ID: ${newOrder.id}`);
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartUI();
        toggleCart();
    } else {
        alert("Payment Failed. Please try again.");
    }
};

// --- Review Logic ---
function injectReviewModalHTML() {
    const html = `
    <div id="review-overlay" class="modal-overlay hidden">
        <div class="modal-content">
            <span id="close-review" class="close-modal">&times;</span>
            <h3>Write a Review</h3>
            <form id="review-form">
                <input type="hidden" id="review-product-id">
                <div class="rating-group">
                    <label>Rating:</label>
                    <select id="review-rating">
                        <option value="5">5 Stars</option>
                        <option value="4">4 Stars</option>
                        <option value="3">3 Stars</option>
                        <option value="2">2 Stars</option>
                        <option value="1">1 Star</option>
                    </select>
                </div>
                <textarea id="review-text" placeholder="Share your experience..." required></textarea>
                <button type="submit" class="btn-primary">Submit Review</button>
            </form>
        </div>
    </div>
    <style>
        .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 3000; display: flex; justify-content: center; align-items: center; }
        .modal-content { background: white; padding: 2rem; border-radius: 8px; width: 90%; max-width: 400px; position: relative; }
        .close-modal { position: absolute; top: 10px; right: 15px; font-size: 1.5rem; cursor: pointer; }
        .hidden { display: none !important; }
        .card-actions-secondary { margin-top: 1rem; display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; }
        .btn-review { background: none; border: none; color: var(--primary-color); cursor: pointer; text-decoration: underline; }
        .view-reviews-link { color: #666; font-size: 0.8rem; }
        .product-reviews { background: #f9f9f9; padding: 10px; margin-top: 10px; border-radius: 4px; font-size: 0.9rem; }
        .review-item { border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 8px; }
        .reviewer { font-weight: 600; margin-right: 5px; }
        .stars { color: gold; }
        .admin-reply { margin-top: 5px; padding-left: 10px; border-left: 2px solid var(--primary-color); font-style: italic; color: #555; }
        .rating-badge { background: #eee; padding: 2px 6px; border-radius: 4px; font-size: 0.8rem; font-weight: 600; }
        .flex-between { display: flex; justify-content: space-between; align-items: center; }
    </style>
    `;
    document.body.insertAdjacentHTML('beforeend', html);

    document.getElementById('review-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const pid = document.getElementById('review-product-id').value;
        const rating = document.getElementById('review-rating').value;
        const comment = document.getElementById('review-text').value;
        const user = localStorage.getItem('user_username') || "Guest";

        const newReview = {
            id: Date.now(),
            productId: parseInt(pid),
            user: user,
            rating: parseInt(rating),
            comment: comment,
            status: "Pending", // Needs Admin Approval
            reply: ""
        };

        reviews.push(newReview);
        localStorage.setItem('reviews', JSON.stringify(reviews));

        alert("Review submitted! It will appear after admin approval.");
        document.getElementById('review-overlay').classList.add('hidden');
        document.getElementById('review-form').reset();
    });
}

function openReviewModal(id) {
    if (!localStorage.getItem('user_token')) {
        return alert("Please login to write a review.");
    }
    document.getElementById('review-product-id').value = id;
    document.getElementById('review-overlay').classList.remove('hidden');
}
