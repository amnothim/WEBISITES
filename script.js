// FIFTHOFJUNES store — update the number below when the business confirms it.
// Format: country code + number, digits only, e.g. 27XXXXXXXXX
const WHATSAPP_NUMBER = "61 999 0506";
const TYPE_LABELS = {
  shirt: "SHIRTS",
  jacket: "JACKETS",
  pants: "PANTS",
  cap: "CAPS"
};
const DEFAULT_SIZES = ["S", "M", "L", "XL", "XXL"];
const PRODUCTS = [
  {id:"charcoal-shirt",name:"Charcoal Shirt",type:"shirt",price:250,image:"images/charcoal-shirt.webp",sizes:DEFAULT_SIZES},
  {id:"white-shirt",name:"White Shirt",type:"shirt",price:250,image:"images/white-shirt.webp",sizes:DEFAULT_SIZES},
  {id:"beige-shirt",name:"Beige Shirt",type:"shirt",price:250,image:"images/beige-shirt.webp",sizes:DEFAULT_SIZES},
  {id:"black-shirt",name:"Black Shirt",type:"shirt",price:250,image:"images/black-shirt.webp",sizes:DEFAULT_SIZES},
  {id:"green-jacket",name:"Green Jacket",type:"jacket",price:500,image:"images/gallery/green-jacket/01-front.webp",sizes:DEFAULT_SIZES},
  {id:"beige-jacket",name:"Beige Jacket",type:"jacket",price:500,image:"images/gallery/beige-jacket/01-front.webp",sizes:DEFAULT_SIZES},
  {id:"turquoise-jacket",name:"Turquoise Jacket",type:"jacket",price:500,image:"images/gallery/turquoise-jacket/01-front.webp",sizes:DEFAULT_SIZES},
  {id:"brown-jacket",name:"Brown Jacket",type:"jacket",price:500,image:"images/gallery/brown-jacket/01-front.webp",sizes:DEFAULT_SIZES},
  {id:"grey-jacket",name:"Grey Jacket",type:"jacket",price:500,image:"images/gallery/grey-jacket/01-front.webp",sizes:DEFAULT_SIZES},
  {id:"black-pants",name:"Black Cargo Pants",type:"pants",price:500,image:"images/gallery/black-pants/01-front.webp",sizes:DEFAULT_SIZES},
  {id:"white-pants",name:"White Cargo Pants",type:"pants",price:500,image:"images/gallery/white-pants/01-front.webp",sizes:DEFAULT_SIZES},
  {id:"black-cap",name:"Black Cap",type:"cap",price:200,image:"images/gallery/black-cap/01-front.webp",sizes:["One Size"]}
];

const GALLERY_PHOTOS = {
  "charcoal-shirt": [
    "images/gallery/charcoal-shirt/01-product.webp",
    "images/gallery/charcoal-shirt/02-label.webp",
    "images/gallery/charcoal-shirt/03-logo.webp",
    "images/gallery/charcoal-shirt/04-fabric.webp"
  ],
  "white-shirt": [
    "images/gallery/white-shirt/01-product.webp",
    "images/gallery/white-shirt/02-label.webp",
    "images/gallery/white-shirt/03-print.webp",
    "images/gallery/white-shirt/04-fabric.webp"
  ],
  "beige-shirt": [
    "images/gallery/beige-shirt/01-product.webp",
    "images/gallery/beige-shirt/02-model.webp",
    "images/gallery/beige-shirt/03-label.webp",
    "images/gallery/beige-shirt/04-print.webp"
  ],
  "black-shirt": [
    "images/gallery/black-shirt/01-product.webp",
    "images/gallery/black-shirt/02-model-back.webp",
    "images/gallery/black-shirt/03-label.webp",
    "images/gallery/black-shirt/04-logo.webp",
    "images/gallery/black-shirt/05-hem.webp"
  ],
  "green-jacket": [
    "images/gallery/green-jacket/01-front.webp",
    "images/gallery/green-jacket/02-back.webp",
    "images/gallery/green-jacket/03-logo-detail.webp",
    "images/gallery/green-jacket/04-button-detail.webp"
  ],
  "beige-jacket": [
    "images/gallery/beige-jacket/01-front.webp",
    "images/gallery/beige-jacket/02-back.webp"
  ],
  "turquoise-jacket": [
    "images/gallery/turquoise-jacket/01-front.webp",
    "images/gallery/turquoise-jacket/02-back.webp",
    "images/gallery/turquoise-jacket/03-collar-detail.webp",
    "images/gallery/turquoise-jacket/04-patch-detail.webp"
  ],
  "brown-jacket": [
    "images/gallery/brown-jacket/01-front.webp",
    "images/gallery/brown-jacket/02-back.webp",
    "images/gallery/brown-jacket/03-collar-detail.webp",
    "images/gallery/brown-jacket/04-texture-detail.webp"
  ],
  'Beige Jacket': [
    "images/gallery/beige-jacket/01-front.webp",
    "images/gallery/beige-jacket/02-back.webp",
    "images/gallery/beige-jacket/03-collar-detail.webp",
    "images/gallery/beige-jacket/04-button-detail.webp"
  ],
  "grey-jacket": [
    "images/gallery/grey-jacket/01-front.webp",
    "images/gallery/grey-jacket/02-back.webp",
    "images/gallery/grey-jacket/03-logo-detail.webp",
    "images/gallery/grey-jacket/04-collar-detail.webp"
  ],
  "black-pants": [
    "images/gallery/black-pants/01-front.webp",
    "images/gallery/black-pants/02-worn.webp",
    "images/gallery/black-pants/03-pocket-detail.webp",
    "images/gallery/black-pants/04-back.webp"
  ],
  "white-pants": [
    "images/gallery/white-pants/01-front.webp",
    "images/gallery/white-pants/02-worn.webp",
    "images/gallery/white-pants/03-pocket-detail.webp",
    "images/gallery/white-pants/04-back.webp"
  ],
  "black-cap": [
    "images/gallery/black-cap/01-front.webp"
  ]
};

PRODUCTS.forEach(product => {
  product.images = GALLERY_PHOTOS[product.id] || [product.image];
  product.image = product.images[0];
});

const money = n => `R${n.toLocaleString('en-ZA')}`;
const $ = id => document.getElementById(id);
let cart = [];
try {
  const saved = JSON.parse(localStorage.getItem('foj-cart') || '[]');
  if (Array.isArray(saved)) {
    cart = saved.filter(item => {
      const product = PRODUCTS.find(p => p.id === item.id);
      return product && product.sizes.includes(item.size) && Number.isInteger(item.qty) && item.qty > 0 && item.qty <= 20;
    });
  }
} catch (error) {}
let selected = null;
const cardIndexes = Object.create(null);
let selectedIndex = 0;
let lastSwipeAt = 0;
const wrap = (n, total) => (n + total) % total;

function toggleMenu() {
  const open = $('navigation').classList.toggle('active');
  document.querySelector('.menu-btn').setAttribute('aria-expanded', String(open));
}

document.querySelectorAll('#navigation a').forEach(link => {
  link.addEventListener('click', () => {
    $('navigation').classList.remove('active');
    document.querySelector('.menu-btn').setAttribute('aria-expanded', 'false');
  });
});

function typeLabel(type) {
  return TYPE_LABELS[type] || type.toUpperCase();
}

function renderProducts(filter = 'all') {
  $('products').innerHTML = PRODUCTS
    .filter(product => filter === 'all' || product.type === filter)
    .map(product => {
      const total = product.images.length;
      const current = wrap(cardIndexes[product.id] || 0, total);
      const controls = total > 1 ? `
        <button type="button" class="gallery-arrow gallery-prev" data-gallery-step="-1" data-product-id="${product.id}" aria-label="Previous photo of ${product.name}">‹</button>
        <button type="button" class="gallery-arrow gallery-next" data-gallery-step="1" data-product-id="${product.id}" aria-label="Next photo of ${product.name}">›</button>
        <div class="gallery-dots" aria-label="${product.name} images">
          ${product.images.map((_, n) => `<button type="button" class="gallery-dot ${n === current ? 'active' : ''}" data-gallery-index="${n}" data-product-id="${product.id}" aria-label="Show photo ${n+1} of ${total}" aria-pressed="${n===current}"></button>`).join('')}
        </div>` : '';

      return `<article class="product">
        <div class="product-image product-gallery-card" data-product-id="${product.id}">
          <button type="button" class="product-photo-open" data-open="${product.id}" aria-label="View ${product.name} details">
            <img class="card-picture" src="${product.images[current]}" alt="${product.name}, photo ${current+1} of ${total}" loading="lazy" decoding="async">
          </button>
          ${total > 1 ? `<span class="gallery-count" aria-live="polite">${current+1} / ${total}</span>` : ""}
          ${controls}
        </div>
        <div class="product-info"><div><h3>${product.name.toUpperCase()}</h3>
          <p>FIFTHOFJUNES / ${typeLabel(product.type)}</p>
          <button type="button" class="product-action" data-open="${product.id}">VIEW PRODUCT →</button>
        </div><strong>${money(product.price)}</strong></div>
      </article>`;
    })
    .join('');
}

function changeCardPhoto(id, newIndex) {
  const product = PRODUCTS.find(p => p.id === id);
  const card = [...document.querySelectorAll('.product-gallery-card')].find(el => el.dataset.productId === id);
  if (!product || !card) return;
  const current = wrap(newIndex, product.images.length);
  cardIndexes[id] = current;
  const img = card.querySelector('.card-picture');
  img.src = product.images[current];
  img.alt = `${product.name}, photo ${current+1} of ${product.images.length}`;
  const count = card.querySelector('.gallery-count');
  if (count) count.textContent = `${current+1} / ${product.images.length}`;
  card.querySelectorAll('[data-gallery-index]').forEach(btn => {
    const active = Number(btn.dataset.galleryIndex) === current;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}

function renderModalPhoto() {
  if (!selected) return;
  const total = selected.images.length;
  selectedIndex = wrap(selectedIndex, total);
  $('modalImage').src = selected.images[selectedIndex];
  $('modalImage').alt = `${selected.name}, photo ${selectedIndex + 1} of ${total}`;
  $('modalPhotoCount').textContent = total > 1 ? `${selectedIndex + 1} / ${total}` : '';
  $('modalPhotoCount').hidden = total < 2;
  $('modalPrev').hidden = total < 2;
  $('modalNext').hidden = total < 2;
  $('modalThumbnails').querySelectorAll('.modal-thumb').forEach((thumb, index) => {
    const active = index === selectedIndex;
    thumb.classList.toggle('active', active);
    thumb.setAttribute('aria-pressed', String(active));
  });
}

function buildSizeOptions(product) {
  const placeholder = '<option value="">Select size</option>';
  return placeholder + product.sizes.map(size => `<option>${size}</option>`).join('');
}

function openProduct(id) {
  selected = PRODUCTS.find(p => p.id === id);
  if (!selected) return;
  selectedIndex = cardIndexes[id] || 0;
  $('modalTitle').textContent = selected.name.toUpperCase();
  $('modalPrice').textContent = money(selected.price);
  $('sizeSelect').innerHTML = buildSizeOptions(selected);
  $('sizeSelect').value = '';
  $('quantityInput').value = 1;
  $('modalThumbnails').innerHTML = selected.images.length > 1 ? selected.images.map((src, index) =>
    `<button type="button" class="modal-thumb" data-modal-index="${index}" aria-label="View photo ${index+1} of ${selected.images.length}"><img src="${src}" alt="" loading="lazy"></button>`
  ).join('') : '';
  renderModalPhoto();
  $('productModal').hidden = false;
  document.body.style.overflow = 'hidden';
  $('closeModal').focus();
}

function closeProduct() {
  $('productModal').hidden = true;
  document.body.style.overflow = '';
}

function saveCart() {
  // Keep the bag usable even when storage is blocked (private browsers or file previews).
  try { localStorage.setItem('foj-cart', JSON.stringify(cart)); } catch (error) {}
  renderCart();
}

function renderCart() {
  $('cartCount').textContent = cart.reduce((sum, item) => sum + item.qty, 0);
  $('cartTotal').textContent = money(cart.reduce((sum, item) => sum + PRODUCTS.find(p => p.id === item.id).price * item.qty, 0));
  $('cartItems').innerHTML = cart.length
    ? cart.map((item, index) => {
        const product = PRODUCTS.find(p => p.id === item.id);
        return `<div class="cart-item"><img src="${product.image}" alt=""><div><strong>${product.name}</strong><p>Size ${item.size} · Qty ${item.qty}</p><button data-remove="${index}">REMOVE</button></div><strong>${money(product.price * item.qty)}</strong></div>`;
      }).join('')
    : '<p>Your bag is empty.</p>';
}

function openCart() {
  $('cartPanel').classList.add('open');
  $('cartPanel').setAttribute('aria-hidden', 'false');
  $('cartShade').hidden = false;
  $('closeCart').focus();
}

function closeCart() {
  $('cartPanel').classList.remove('open');
  $('cartPanel').setAttribute('aria-hidden', 'true');
  $('cartShade').hidden = true;
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(button => button.classList.remove('active'));
    btn.classList.add('active');
    renderProducts(btn.dataset.filter);
  });
});

$('products').addEventListener('click', event => {
  const step = event.target.closest('[data-gallery-step]');
  if (step) {
    const id = step.dataset.productId;
    changeCardPhoto(id, (cardIndexes[id] || 0) + Number(step.dataset.galleryStep));
    return;
  }
  const dot = event.target.closest('[data-gallery-index]');
  if (dot) {
    changeCardPhoto(dot.dataset.productId, Number(dot.dataset.galleryIndex));
    return;
  }
  const open = event.target.closest('[data-open]');
  if (open && Date.now() - lastSwipeAt > 450) openProduct(open.dataset.open);
});

$('modalPrev').addEventListener('click', () => {
  selectedIndex--;
  renderModalPhoto();
});
$('modalNext').addEventListener('click', () => {
  selectedIndex++;
  renderModalPhoto();
});
$('modalThumbnails').addEventListener('click', event => {
  const btn = event.target.closest('[data-modal-index]');
  if (!btn) return;
  selectedIndex = Number(btn.dataset.modalIndex);
  renderModalPhoto();
});

function enableSwipe(element, callback) {
  let x = 0;
  let y = 0;
  element.addEventListener('touchstart', event => {
    if (event.touches.length !== 1) return;
    x = event.touches[0].clientX;
    y = event.touches[0].clientY;
  }, {passive: true});
  element.addEventListener('touchend', event => {
    if (!event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - x;
    const dy = event.changedTouches[0].clientY - y;
    if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      lastSwipeAt = Date.now();
      callback(dx < 0 ? 1 : -1, event);
    }
  }, {passive: true});
}

enableSwipe($('products'), (delta, event) => {
  const card = event.target.closest('.product-gallery-card');
  if (!card) return;
  changeCardPhoto(card.dataset.productId, (cardIndexes[card.dataset.productId] || 0) + delta);
});

enableSwipe($('modalGallery'), delta => {
  selectedIndex += delta;
  renderModalPhoto();
});

$('closeModal').addEventListener('click', closeProduct);
$('productModal').addEventListener('click', event => {
  if (event.target === $('productModal')) closeProduct();
});
$('addToBag').addEventListener('click', () => {
  const size = $('sizeSelect').value;
  const qty = Number($('quantityInput').value);
  if (!size) {
    alert('Please select a size.');
    return;
  }
  if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
    alert('Choose a quantity between 1 and 20.');
    return;
  }
  const existing = cart.find(item => item.id === selected.id && item.size === size);
  if (existing) {
    if (existing.qty + qty > 20) {
      alert('Maximum 20 per item and size.');
      return;
    }
    existing.qty += qty;
  } else {
    cart.push({id: selected.id, size, qty});
  }
  saveCart();
  closeProduct();
  openCart();
});
$('cartTrigger').addEventListener('click', openCart);
$('closeCart').addEventListener('click', closeCart);
$('cartShade').addEventListener('click', closeCart);
$('cartItems').addEventListener('click', event => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  cart.splice(Number(button.dataset.remove), 1);
  saveCart();
});
$('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) {
    $('checkoutHelp').textContent = 'Add an item first.';
    return;
  }
  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    $('checkoutHelp').textContent = 'Checkout setup needed: add the brand WhatsApp number to script.js (WHATSAPP_NUMBER).';
    return;
  }
  const total = cart.reduce((sum, item) => sum + PRODUCTS.find(p => p.id === item.id).price * item.qty, 0);
  const lines = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    return `• ${product.name} | Size ${item.size} | Qty ${item.qty} | ${money(product.price * item.qty)}`;
  });
  const message = `Hi FIFTHOFJUNES! I'd like to order:\n\n${lines.join('\n')}\n\nSubtotal: ${money(total)}\nPlease confirm availability and delivery cost.`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeProduct();
    closeCart();
    return;
  }
  if (!$('productModal').hidden && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
    selectedIndex += event.key === 'ArrowRight' ? 1 : -1;
    renderModalPhoto();
    event.preventDefault();
  }
});

renderProducts();
renderCart();
