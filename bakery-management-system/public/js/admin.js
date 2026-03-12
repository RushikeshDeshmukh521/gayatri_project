document.addEventListener('DOMContentLoaded', () => {
    checkAdminAuth();
    setupNavigation();
    loadData();
    setupProductForm();
    setupLogout();
});

// State Management (Sync with main.js keys)
let products = JSON.parse(localStorage.getItem('products')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let reviews = JSON.parse(localStorage.getItem('reviews')) || [];

function checkAdminAuth() {
    const token = localStorage.getItem('admin_token');
    const role = localStorage.getItem('admin_role');
    if (!token || role !== 'admin') {
        alert("Access Denied: Admins only.");
        window.location.href = 'admin-login.html';
    }
}

function setupNavigation() {
    const buttons = document.querySelectorAll('.nav-btn[data-target]');
    const sections = document.querySelectorAll('.admin-section');
    const title = document.getElementById('page-title');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(btn.dataset.target).classList.add('active');
            title.textContent = btn.innerText.trim();
        });
    });
}

function loadData() {
    // Refresh from LS
    products = JSON.parse(localStorage.getItem('products')) || [];
    orders = JSON.parse(localStorage.getItem('orders')) || [];
    reviews = JSON.parse(localStorage.getItem('reviews')) || [];

    renderProductTable();
    renderOrderTable();
    renderReviewTable();
    updateDashboardStats();
}

// Stats
function updateDashboardStats() {
    const stats = document.querySelectorAll('.stat-value');
    if (stats.length >= 4) {
        stats[0].textContent = orders.length; // Total Orders

        const totalRevenue = orders
            .filter(o => o.status === 'Success')
            .reduce((sum, o) => sum + parseInt(o.total), 0);
        stats[1].textContent = `₹${totalRevenue}`; // Revenue

        const pendingReviews = reviews.filter(r => r.status === 'Pending').length;
        stats[2].textContent = pendingReviews;

        stats[3].textContent = products.length; // Menu items
    }
}

// --- Product Management ---
function renderProductTable() {
    const tbody = document.getElementById('product-table-body');
    tbody.innerHTML = products.map(p => `
        <tr>
            <td><img src="${p.imageUrl || p.image}" alt="${p.name}"></td>
            <td>${p.name}</td>
            <td>${p.category}</td>
            <td>₹${p.price}</td>
            <td>
                <button class="action-btn btn-edit" onclick="editProduct(${p.id})"><i class="fas fa-edit"></i></button>
                <button class="action-btn btn-delete" onclick="deleteProduct(${p.id})"><i class="fas fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function setupProductForm() {
    const addBtn = document.getElementById('add-product-btn');
    const formContainer = document.getElementById('product-form-container');
    const cancelBtn = document.getElementById('cancel-product');
    const form = document.getElementById('product-form');

    addBtn.addEventListener('click', () => {
        form.reset();
        document.getElementById('prod-id').value = '';
        formContainer.classList.remove('hidden');
    });

    cancelBtn.addEventListener('click', () => {
        formContainer.classList.add('hidden');
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const id = document.getElementById('prod-id').value;
        const newProduct = {
            id: id ? parseInt(id) : Date.now(),
            name: document.getElementById('prod-name').value,
            category: document.getElementById('prod-category').value,
            price: parseInt(document.getElementById('prod-price').value),
            weight: document.getElementById('prod-weight').value,
            dietary: document.getElementById('prod-dietary').value,
            imageUrl: document.getElementById('prod-image').value || "https://placehold.co/100",
            isBestseller: false // Default
        };

        if (id) {
            const index = products.findIndex(p => p.id == id);
            products[index] = newProduct;
            showToast("Product Updated Successfully!");
        } else {
            products.push(newProduct);
            showToast("Product Added Successfully!");
        }

        localStorage.setItem('products', JSON.stringify(products)); // Sync Key
        renderProductTable();
        updateDashboardStats();
        formContainer.classList.add('hidden');
    });
}

window.editProduct = function (id) {
    const p = products.find(p => p.id === id);
    if (p) {
        document.getElementById('prod-id').value = p.id;
        document.getElementById('prod-name').value = p.name;
        document.getElementById('prod-category').value = p.category;
        document.getElementById('prod-price').value = p.price;
        document.getElementById('prod-weight').value = p.weight;
        document.getElementById('prod-dietary').value = p.dietary;
        document.getElementById('prod-image').value = p.imageUrl || p.image;
        document.getElementById('product-form-container').classList.remove('hidden');
    }
};

window.deleteProduct = function (id) {
    if (confirm("Delete this product?")) {
        products = products.filter(p => p.id !== id);
        localStorage.setItem('products', JSON.stringify(products));
        renderProductTable();
        updateDashboardStats();
        showToast("Product Deleted!");
    }
};

// --- Order Management ---
function renderOrderTable() {
    const tbody = document.getElementById('order-table-body');
    // Sort by newest first
    const sortedOrders = [...orders].reverse();
    tbody.innerHTML = sortedOrders.map(o => `
        <tr>
            <td>${o.id}</td>
            <td>${o.customer}</td>
            <td>${o.items}</td>
            <td>₹${o.total}</td>
            <td><span class="badge ${o.status.toLowerCase()}">${o.status}</span></td>
            <td>${o.date}</td>
        </tr>
    `).join('');
}

// --- Review Moderation ---
function renderReviewTable() {
    const tbody = document.getElementById('review-table-body');
    // Only show pending reviews? Or all? User asked for "pending queue".
    // Let's show all but highlight pending.
    const sortedReviews = reviews.sort((a, b) => (a.status === 'Pending' ? -1 : 1));

    tbody.innerHTML = sortedReviews.map(r => `
        <tr class="${r.status === 'Pending' ? 'bg-warning-light' : ''}">
            <td>${r.user}</td>
            <td>Product ID: ${r.productId}</td>
            <td>${r.rating} <i class="fas fa-star text-warning"></i></td>
            <td>
                <p>${r.comment}</p>
                ${r.reply ? `<small>Reply: ${r.reply}</small>` : ''}
            </td>
            <td>
                ${r.status === 'Pending' ? `
                    <button class="action-btn btn-approve" onclick="approveReview(${r.id})"><i class="fas fa-check"></i></button>
                    <button class="action-btn btn-reject" onclick="rejectReview(${r.id})"><i class="fas fa-times"></i></button>
                ` : `<span class="badge ${r.status.toLowerCase()}">${r.status}</span>`}
                
                <button class="action-btn btn-edit" title="Reply" onclick="replyToReview(${r.id})"><i class="fas fa-reply"></i></button>
            </td>
        </tr>
    `).join('');
}

window.approveReview = function (id) {
    const review = reviews.find(r => r.id === id);
    if (review) {
        review.status = "Approved";
        saveReviews();
        showToast("Review Approved!");
    }
};

window.rejectReview = function (id) {
    const review = reviews.find(r => r.id === id);
    if (review) {
        review.status = "Rejected";
        saveReviews();
        showToast("Review Rejected!");
    }
};

window.replyToReview = function (id) {
    const review = reviews.find(r => r.id == id);
    if (review) {
        const reply = prompt("Enter your reply:", review.reply || "");
        if (reply !== null) {
            review.reply = reply;
            // When an admin replies, we automatically approve it so it shows up
            review.status = "Approved";
            saveReviews();
            showToast("Reply Saved & Review Approved!");
        }
    } else {
        console.error("Review not found for ID:", id);
    }
};

function saveReviews() {
    localStorage.setItem('reviews', JSON.stringify(reviews));
    renderReviewTable();
    updateDashboardStats();
}

function setupLogout() {
    const logoutBtn = document.getElementById('admin-logout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm("Are you sure you want to logout?")) {
                localStorage.removeItem('admin_token');
                localStorage.removeItem('admin_role');
                localStorage.removeItem('admin_username');
                localStorage.removeItem('admin_email');
                window.location.href = 'index.html';
            }
        });
    }
}

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('hidden'), 3000);
}
