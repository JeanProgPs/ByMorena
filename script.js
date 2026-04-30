/**
 * By Morena Brechó - Virtual Store Logic
 */

// Store Configuration
const STORE_PHONE = "5521993489824"; // Placeholder number, user needs to update
const STORE_NAME = "By Morena Brechó";

// Product Data - Easy to maintain list
const products = [
  {
    id: 1,
    title: "Vestido Midi Floral Vintage",
    brand: "Zara",
    size: "M",
    price: 89.90,
    originalPrice: 159.90,
    image: "img/product-1.jpg",
    condition: "Excelente"
  },
  {
    id: 2,
    title: "Blazer Alfaiataria Bege",
    brand: "Renner",
    size: "G",
    price: 120.00,
    originalPrice: 220.00,
    image: "img/product-2.jpg",
    condition: "Semi-novo"
  },
  {
    id: 3,
    title: "Calça Mom Jeans Cintura Alta",
    brand: "Levi's",
    size: "38",
    price: 75.00,
    originalPrice: 180.00,
    image: "img/product-3.jpg",
    condition: "Marcas de uso"
  },
  {
    id: 4,
    title: "Bolsa de Couro Estruturada",
    brand: "Arezzo",
    size: "Único",
    price: 150.00,
    originalPrice: 350.00,
    image: "img/product-4.jpg",
    condition: "Excelente"
  },
  {
    id: 5,
    title: "Camisa de Linho Branca",
    brand: "Farm",
    size: "P",
    price: 65.00,
    originalPrice: 130.00,
    image: "img/product-5.jpg",
    condition: "Novo s/ tag"
  },
  {
    id: 6,
    title: "Saia Midi Plissada Terracota",
    brand: "C&A",
    size: "M",
    price: 95.00,
    originalPrice: 140.00,
    image: "img/product-6.jpg",
    condition: "Excelente"
  }
];

// Shopping Cart Array
let cart = [];

// DOM Elements
const productsGrid = document.getElementById('products-grid');
const cartOverlay = document.getElementById('cart-overlay');
const cartSidebar = document.getElementById('cart-sidebar');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');

// Format currency
const formatCurrency = (value) => {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// Render Products
const renderProducts = () => {
  productsGrid.innerHTML = '';
  
  products.forEach(product => {
    const productCard = document.createElement('div');
    productCard.className = 'product-card';
    
    // Calculate discount percentage
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    
    productCard.innerHTML = `
      <div class="product-image-wrapper">
        <span class="product-tag">-${discount}% OFF</span>
        <img src="${product.image}" alt="${product.title}" class="product-img">
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <h3 class="product-title">${product.title}</h3>
        
        <div class="product-meta">
          <span class="product-size">Tam: ${product.size}</span>
          <span class="product-condition"><i class="fa-solid fa-star"></i> ${product.condition}</span>
        </div>
        
        <div class="product-pricing">
          <span class="original-price">${formatCurrency(product.originalPrice)}</span>
          <span class="product-price">${formatCurrency(product.price)}</span>
        </div>
        
        <button class="btn add-to-cart-btn" onclick="addToCart(${product.id})">
          <i class="fa-solid fa-cart-plus"></i> Comprar
        </button>
      </div>
    `;
    
    productsGrid.appendChild(productCard);
  });
};

// Add to Cart
window.addToCart = (productId) => {
  const product = products.find(p => p.id === productId);
  
  // Check if item already in cart
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  
  updateCart();
  showToast(`${product.title} adicionado ao carrinho!`);
};

// Remove from cart
window.removeFromCart = (productId) => {
  cart = cart.filter(item => item.id !== productId);
  updateCart();
};

// Update Cart UI
const updateCart = () => {
  // Update count
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = totalItems;
  
  // Update Items UI
  cartItemsContainer.innerHTML = '';
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<div class="empty-cart-msg">Seu carrinho está vazio.</div>';
    checkoutBtn.disabled = true;
    cartTotalPrice.textContent = 'R$ 0,00';
    return;
  }
  
  checkoutBtn.disabled = false;
  
  let totalValue = 0;
  
  cart.forEach(item => {
    totalValue += item.price * item.quantity;
    
    const cartItemEl = document.createElement('div');
    cartItemEl.className = 'cart-item';
    
    cartItemEl.innerHTML = `
      <img src="${item.image}" alt="${item.title}" class="cart-item-img">
      <div class="cart-item-info">
        <h4 class="cart-item-title">${item.title} ${item.quantity > 1 ? `(x${item.quantity})` : ''}</h4>
        <p class="cart-item-price">${formatCurrency(item.price * item.quantity)}</p>
      </div>
      <button class="remove-item" onclick="removeFromCart(${item.id})" aria-label="Remover">
        <i class="fa-solid fa-trash"></i>
      </button>
    `;
    
    cartItemsContainer.appendChild(cartItemEl);
  });
  
  // Update Total
  cartTotalPrice.textContent = formatCurrency(totalValue);
};

// Open/Close Cart
const openCart = () => {
  cartOverlay.classList.add('active');
  cartSidebar.classList.add('active');
  document.body.style.overflow = 'hidden'; // Prevent scrolling
};

const closeCart = () => {
  cartOverlay.classList.remove('active');
  cartSidebar.classList.remove('active');
  document.body.style.overflow = '';
};

// Checkout via WhatsApp
const checkout = () => {
  if (cart.length === 0) return;
  
  let message = `Olá, ${STORE_NAME}! Gostaria de finalizar a compra dos seguintes garimpos:\n\n`;
  
  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.title} (Tam: ${item.size}) - ${formatCurrency(item.price * item.quantity)}\n`;
  });
  
  const totalValue = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  message += `\n*Total: ${formatCurrency(totalValue)}*\n\n`;
  message += `Como podemos prosseguir com o pagamento e entrega?`;
  
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${STORE_PHONE}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
};

// Toast Notification
const showToast = (message) => {
  // Remove existing toast if any
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-check-circle"></i> ${message}`;
  
  document.body.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after 3s
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
};

// Event Listeners
openCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', checkout);

// Init
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCart();
});
