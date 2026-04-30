// Initialize Cart
let cart = JSON.parse(localStorage.getItem('kasiCart')) || [];

// Update Cart Badge globally
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Add to Cart
function addToCart(productId) {
    const products = getProducts();
    const product = products.find(p => p.id === productId);
    
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        localStorage.setItem('kasiCart', JSON.stringify(cart));
        updateCartBadge();
        
        // Optional: show a small toast or visual feedback
        alert('Added ' + product.name + ' to cart!');
    }
}

// Check Authentication
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('kasiUser'));
    const isVerified = localStorage.getItem('kasi2FA');
    
    const currentPath = window.location.pathname;
    const isAuthPage = currentPath.includes('login') || currentPath.includes('signup') || currentPath.includes('verify');
    
    if (!user || !isVerified) {
        // Not fully logged in
        if (!isAuthPage && !currentPath.endsWith('index.html') && currentPath !== '/') {
            window.location.href = 'login.html';
        }
    } else {
        // Logged in
        if (isAuthPage) {
            window.location.href = 'shop.html';
        }
        
        // Update user name in header if element exists
        const userNameEl = document.getElementById('userName');
        if (userNameEl) {
            userNameEl.textContent = 'Hi, ' + user.name;
        }
    }
}

function logout() {
    localStorage.removeItem('kasiUser');
    localStorage.removeItem('kasi2FA');
    window.location.href = 'index.html';
}

// Format Currency
function formatPrice(amount) {
    return 'R ' + parseFloat(amount).toFixed(2);
}

// Run on page load
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
});
