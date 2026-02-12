// Product Data
const products = [
    {
        id: 1,
        name: "Minimalist Watch",
        price: 199.00,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Designer Leather Bag",
        price: 349.50,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Classic Sunglasses",
        price: 129.00,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Premium Sneakers",
        price: 159.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "Wireless Headphones",
        price: 249.00,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Modern Lamp",
        price: 89.00,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
    }
];

// Initialize Cart
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements
const productsContainer = document.getElementById('products-grid');
const featuredContainer = document.getElementById('featured-grid');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountElement = document.getElementById('cart-count');
const cartTotalElement = document.getElementById('cart-total');
const cartSubtotalElement = document.getElementById('cart-subtotal');

// Function to render products
function renderProducts(container, maxItems = null) {
    if (!container) return;

    container.innerHTML = '';
    const itemsToRender = maxItems ? products.slice(0, maxItems) : products;

    itemsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Function to add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    // Simple notification
    const btn = event.target;
    const originalText = btn.innerText;
    btn.innerText = "Added!";
    setTimeout(() => {
        btn.innerText = originalText;
    }, 1000);
}

// Function to remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    renderCart(); // Re-render cart page if on it
}

// Function to update cart in storage and UI
function updateCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Function to update cart count badge
function updateCartCount() {
    if (cartCountElement) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElement.innerText = totalItems;
    }
}

// Function to render cart page
function renderCart() {
    if (!cartItemsContainer) return;

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<tr><td colspan="4" style="text-align:center;">Your cart is empty.</td></tr>';
        if (cartTotalElement) cartTotalElement.innerText = "$0.00";
        if (cartSubtotalElement) cartSubtotalElement.innerText = "$0.00";
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {
        const total = item.price * item.quantity;
        subtotal += total;

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="cart-item-info">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div>
                        <h4>${item.name}</h4>
                        <p>$${item.price.toFixed(2)}</p>
                    </div>
                </div>
            </td>
            <td>
                <input type="number" value="${item.quantity}" min="1" 
                       onchange="updateQuantity(${item.id}, this.value)" 
                       style="width: 50px; padding: 5px;">
            </td>
            <td>$${total.toFixed(2)}</td>
            <td><button class="remove-btn" onclick="removeFromCart(${item.id})">&times;</button></td>
        `;
        cartItemsContainer.appendChild(row);
    });

    if (cartSubtotalElement) cartSubtotalElement.innerText = `$${subtotal.toFixed(2)}`;
    if (cartTotalElement) cartTotalElement.innerText = `$${subtotal.toFixed(2)}`;
}

// Function to update quantity directly
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item && newQuantity > 0) {
        item.quantity = parseInt(newQuantity);
        updateCart();
        renderCart();
    }
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    // Check which page we are on
    if (productsContainer) {
        renderProducts(productsContainer);
    } else if (featuredContainer) {
        renderProducts(featuredContainer, 3); // Featured items
    } else if (cartItemsContainer) {
        renderCart();
    }
});
