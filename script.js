// Sample product data
const products = [
    { id: 1, name: "Smartphone", price: 599, image: "https://via.placeholder.com/150?text=Smartphone" },
    { id: 2, name: "Laptop", price: 1299, image: "https://via.placeholder.com/150?text=Laptop" },
    { id: 3, name: "Headphones", price: 199, image: "https://via.placeholder.com/150?text=Headphones" },
    { id: 4, name: "Smartwatch", price: 249, image: "https://via.placeholder.com/150?text=Smartwatch" },
    { id: 5, name: "Camera", price: 899, image: "https://via.placeholder.com/150?text=Camera" },
    { id: 6, name: "Tablet", price: 499, image: "https://via.placeholder.com/150?text=Tablet" }
];

let cartCount = 0;

// Function to render products
function renderProducts( ) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(productCard);
    });
}

// Function to handle adding to cart
function addToCart(productId) {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    alert(`Product added to cart! Total items: ${cartCount}`);
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});
