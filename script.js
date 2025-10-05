/* Product listing and modal logic */

const products = [
    { id:1, name:"Classic Headphones", category:"Electronics", price:2499, description:"Over-ear comfy headphones with rich bass and noise isolation.", image:"https://picsum.photos/seed/p1/800/600" },
    { id:2, name:"Minimal Wristwatch", category:"Accessories", price:3499, description:"Sleek watch with leather strap and minimalist dial.", image:"https://picsum.photos/seed/p2/800/600" },
    { id:3, name:"Cozy Knit Sweater", category:"Fashion", price:1999, description:"Warm sweater made from soft, sustainable yarn.", image:"https://picsum.photos/seed/p3/800/600" },
    { id:4, name:"Ceramic Planter Set", category:"Home", price:899, description:"Set of two handmade planters — perfect for indoor herbs.", image:"https://picsum.photos/seed/p4/800/600" },
    { id:5, name:"Bluetooth Speaker", category:"Electronics", price:1799, description:"Portable speaker with 12 hours battery and crisp sound.", image:"https://picsum.photos/seed/p5/800/600" },
    { id:6, name:"Canvas Tote Bag", category:"Accessories", price:599, description:"Durable tote bag with reinforced handles.", image:"https://picsum.photos/seed/p6/800/600" },
    { id:7, name:"Smart Fitness Band", category:"Gadgets", price:2299, description:"Tracks your heart rate, steps, and sleep quality with OLED display.", image:"https://picsum.photos/seed/p7/800/600" },
    { id:8, name:"Aromatherapy Diffuser", category:"Home", price:1599, description:"Ultrasonic diffuser with color-changing LED and timer modes.", image:"https://picsum.photos/seed/p8/800/600" },
    { id:9, name:"Wireless Mouse", category:"Electronics", price:799, description:"Ergonomic design with silent clicks and long battery life.", image:"https://picsum.photos/seed/p9/800/600" },
    { id:10, name:"Bamboo Sunglasses", category:"Fashion", price:1299, description:"Eco-friendly polarized shades made from real bamboo.", image:"https://picsum.photos/seed/p10/800/600" },
    { id:11, name:"Yoga Mat", category:"Fitness", price:999, description:"Non-slip surface with 6mm cushioning for daily yoga or workout.", image:"https://picsum.photos/seed/p11/800/600" },
    { id:12, name:"Wireless Keyboard", category:"Gadgets", price:1599, description:"Compact Bluetooth keyboard with soft keys and rechargeable battery.", image:"https://picsum.photos/seed/p12/800/600" },
    { id:13, name:"Cookware Set", category:"Kitchen", price:2499, description:"Non-stick 5-piece set ideal for everyday cooking.", image:"https://picsum.photos/seed/p13/800/600" },
    { id:14, name:"Reading Lamp", category:"Home", price:1199, description:"Adjustable LED lamp with warm and cool light modes.", image:"https://picsum.photos/seed/p14/800/600" },
    { id:15, name:"Leather Wallet", category:"Accessories", price:899, description:"Classic bifold wallet crafted from genuine leather.", image:"https://picsum.photos/seed/p15/800/600" },
    { id:16, name:"Scented Candle Pack", category:"Home", price:699, description:"Pack of 3 natural soy candles with lavender and vanilla scents.", image:"https://picsum.photos/seed/p16/800/600" },
    { id:17, name:"Gaming Mousepad", category:"Electronics", price:499, description:"Extended mousepad with stitched edges and non-slip base.", image:"https://picsum.photos/seed/p17/800/600" },
    { id:18, name:"Notebook Set", category:"Stationery", price:299, description:"Set of 3 premium notebooks with soft covers and 120 pages each.", image:"https://picsum.photos/seed/p18/800/600" },
    { id:19, name:"Coffee Maker", category:"Kitchen", price:3299, description:"Compact drip coffee machine with auto shut-off feature.", image:"https://picsum.photos/seed/p19/800/600" },
    { id:20, name:"Wireless Earbuds", category:"Gadgets", price:2799, description:"True wireless earbuds with touch control and fast charging.", image:"https://picsum.photos/seed/p20/800/600" },
    { id:21, name:"Laptop Stand", category:"Office", price:1099, description:"Adjustable aluminum stand for ergonomic laptop use.", image:"https://picsum.photos/seed/p21/800/600" },
    { id:22, name:"Baby Soft Blanket", category:"Kids", price:899, description:"Ultra-soft cotton blanket perfect for babies and toddlers.", image:"https://picsum.photos/seed/p22/800/600" },
    { id:23, name:"Succulent Terrarium", category:"Garden", price:1299, description:"Glass terrarium kit with mini succulents and pebbles.", image:"https://picsum.photos/seed/p23/800/600" },
    { id:24, name:"Portable Power Bank", category:"Electronics", price:1699, description:"10000mAh fast-charging power bank with dual USB ports.", image:"https://picsum.photos/seed/p24/800/600" },
    { id:25, name:"Mini Tripod Stand", category:"Photography", price:699, description:"Flexible tripod compatible with phones and cameras.", image:"https://picsum.photos/seed/p25/800/600" },
    { id:26, name:"Office Chair Cushion", category:"Furniture", price:1499, description:"Ergonomic memory foam cushion for long working hours.", image:"https://picsum.photos/seed/p26/800/600" }
];

const grid = document.getElementById('product-grid');
const searchInput = document.getElementById('search');
const categoryFilters = document.getElementById('category-filters');
const emptyMsg = document.getElementById('empty-msg');

const modal = document.getElementById('product-modal');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const modalBackdrop = document.getElementById('modal-backdrop');

let activeCategory = 'All';
let query = '';

const formatPrice = (value) => {
  try {
    return value.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });
  } catch {
    return '₹' + value;
  }
};

function buildCategoryButtons() {
  const cats = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  categoryFilters.innerHTML = '';
  cats.forEach((c) => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn';
    btn.type = 'button';
    btn.innerText = c;
    btn.dataset.category = c;
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', c === 'All' ? 'true' : 'false');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.setAttribute('aria-selected', 'false'));
      btn.setAttribute('aria-selected', 'true');
      activeCategory = c;
      renderFiltered();
    });
    categoryFilters.appendChild(btn);
  });
}

function renderProducts(list) {
  grid.innerHTML = '';
  if (!list.length) {
    emptyMsg.hidden = false;
    return;
  }
  emptyMsg.hidden = true;
  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="card-media"><img src="${p.image}" alt="${p.name}"></div>
      <div class="card-body">
        <h3 class="card-title">${p.name}</h3>
        <div class="card-meta">
          <span class="price">${formatPrice(p.price)}</span>
          <span class="cat-label">${p.category}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => openModal(p));
    card.addEventListener('keydown', (e) => { if (e.key === 'Enter') openModal(p); });
    grid.appendChild(card);
  });
}

function renderFiltered() {
  const q = query.trim().toLowerCase();
  const filtered = products.filter(p => {
    const matchCategory = activeCategory === 'All' ? true : p.category === activeCategory;
    const matchSearch = !q ? true : (p.name + ' ' + p.description + ' ' + p.category).toLowerCase().includes(q);
    return matchCategory && matchSearch;
  });
  renderProducts(filtered);
}

function openModal(product) {
  modalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-media"><img src="${product.image}" alt="${product.name}"></div>
      <div class="modal-info">
        <h2>${product.name}</h2>
        <p class="price">${formatPrice(product.price)}</p>
        <p>${product.description}</p>
        <div style="margin-top:1rem; display:flex; gap:.5rem;">
          <button class="btn btn-primary" id="buy-now">Add to cart</button>
          <button class="btn btn-ghost" id="close-modal-ghost">Close</button>
        </div>
      </div>
    </div>
  `;
  modal.setAttribute('aria-hidden', 'false');
  modalClose.focus();
  document.getElementById('buy-now').addEventListener('click', () => {
    alert(`${product.name} added to cart (demo).`);
  });
  document.getElementById('close-modal-ghost').addEventListener('click', closeModal);
}

function closeModal() {
  modal.setAttribute('aria-hidden', 'true');
  modalBody.innerHTML = '';
}

searchInput.addEventListener('input', (e) => {
  query = e.target.value;
  renderFiltered();
});

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
});

buildCategoryButtons();
renderProducts(products);
