/* ================================
   🔥 PRODUCTOS (usa tus imágenes)
================================= */
const PRODUCTS = [
  { 
    id: 1,
    title: "Bissell limpiador a vapor portátil",
    category: "hogar",
    price: 249.00,
    img: "img/bissell limpiador a vapor portatin.png",
    stars: 4.7
  },
  {
    id: 2,
    title: "Carote — Juego de 21 ollas",
    category: "cocina",
    price: 399.00,
    img: "img/carote juego de 21 ollas.png",
    stars: 4.8
  },
  {
    id: 3,
    title: "Joymoop — Trapeador y cubo",
    category: "organizacion",
    price: 149.00,
    img: "img/joymoop juego de trapeador y cubo con escurridor.png",
    stars: 4.6
  },
  {
    id: 4,
    title: "Juego de guantes",
    category: "hogar",
    price: 39.00,
    img: "img/juego de guante.png",
    stars: 4.4
  },
  {
    id: 5,
    title: "Lámpara de Mesa Minimal",
    category: "decoracion",
    price: 89.00,
    img: "img/Lámpara de Mesa Minimal.png",
    stars: 4.9
  },
  {
    id: 6,
    title: "Licuadora profesional",
    category: "cocina",
    price: 199.00,
    img: "img/licuadora.png",
    stars: 4.6
  },
  {
    id: 7,
    title: "MR. SIGA Combo de embolo de inodoro y cepillo",
    category: "hogar",
    price: 59.00,
    img: "img/MR. SIGA Combo de embolo de inodoro y cepillo.png",
    stars: 4.5
  },
  {
    id: 8,
    title: "Organizador magnetico",
    category: "organizacion",
    price: 49.00,
    img: "img/organizador magnetico.png",
    stars: 4.7
  },

  // === Nuevos productos con tus otras imágenes ===
  {
    id: 9,
    title: "Dispensador de baño cerámico gota con rayas",
    category: "hogar",
    price: 69.00,
    img: "img/dispensador de baño ceramico gota con rayas.png",
    stars: 4.6
  },
  {
    id: 10,
    title: "Dispensador de baño vidrio acanalado",
    category: "hogar",
    price: 74.00,
    img: "img/dispensador de baño vidrio acanalado.png",
    stars: 4.7
  },
  {
    id: 11,
    title: "Jarra Borosilicato",
    category: "cocina",
    price: 49.00,
    img: "img/Jarra Borosilicato.png",
    stars: 4.8
  },
  {
    id: 12,
    title: "Mueble de Cocina Alacena Gante Rovere Niebla 60cm ancho",
    category: "cocina",
    price: 499.00,
    img: "img/Mueble de Cocina Alacena Gante Rovere Niebla 60cm ancho.png",
    stars: 4.9
  },
  {
    id: 13,
    title: "Mueble de Cocina Bajo Francia",
    category: "cocina",
    price: 459.00,
    img: "img/Mueble de Cocina Bajo Francia.png",
    stars: 4.8
  }
];

/* ================================
   VARIABLES
================================= */
const grid = document.getElementById("productGrid");
const resultCount = document.getElementById("resultCount");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");

const cartList = document.getElementById("cartList");
const cartTotal = document.getElementById("cartTotal");
const cartCount = document.getElementById("cartCount");
const emptyCartBtn = document.getElementById("emptyCartBtn");
const buyBtn = document.getElementById("buyBtn");

const categoryButtons = document.querySelectorAll(".cat");

let currentCategory = "all";
let currentSearch = "";
let products = [...PRODUCTS];

// Carrito
let cart = [];

/* ================================
   🔐 LOCALSTORAGE CARRITO
================================= */
function loadCart() {
  const saved = localStorage.getItem("fchic_cart");
  if (saved) {
    try {
      cart = JSON.parse(saved) || [];
    } catch (e) {
      cart = [];
    }
  }
}

function saveCart() {
  localStorage.setItem("fchic_cart", JSON.stringify(cart));
}

/* ================================
   🔥 RENDER DE PRODUCTOS
================================= */
function renderProducts() {
  grid.innerHTML = "";

  let filtered = products.filter(p =>
    (currentCategory === "all" || p.category === currentCategory) &&
    p.title.toLowerCase().includes(currentSearch.toLowerCase())
  );

  resultCount.innerText = `${filtered.length} productos`;

  filtered.forEach(p => {
    const card = document.createElement("div");
    card.className = "card product";

    card.innerHTML = `
      <img class="p-img" src="${p.img}" alt="${p.title}">
      <div class="title">${p.title}</div>
      <div class="meta">⭐ ${p.stars}</div>
      <div class="price">S/ ${p.price.toFixed(2)}</div>

      <div class="actions">
        <button class="btn-small" onclick="addToCart(${p.id})">Agregar</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

/* ================================
   🔥 FILTROS POR CATEGORÍA
================================= */
categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.cat;
    categoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts();
  });
});

/* ================================
   🔥 BUSCADOR
================================= */
if (searchInput) {
  searchInput.addEventListener("input", () => {
    currentSearch = searchInput.value;
    renderProducts();
  });
}

/* ================================
   🔥 ORDENAMIENTO
================================= */
if (sortSelect) {
  sortSelect.addEventListener("change", () => {
    const val = sortSelect.value;

    if (val === "price_asc") {
      products.sort((a, b) => a.price - b.price);
    }
    if (val === "price_desc") {
      products.sort((a, b) => b.price - a.price);
    }
    if (val === "rating_desc") {
      products.sort((a, b) => b.stars - a.stars);
    }
    
    renderProducts();
  });
}

/* ================================
   🛒 CARRITO: OPERACIONES
================================= */
function addToCart(id) {
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;

  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: prod.id,
      title: prod.title,
      price: prod.price,
      img: prod.img,
      qty: 1
    });
  }

  saveCart();
  renderCart();
}

function updateQuantity(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }

  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  renderCart();
}

function emptyCart() {
  cart = [];
  saveCart();
  renderCart();
}

function calculateCart() {
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    total += item.price * item.qty;
    count += item.qty;
  });

  return { total, count };
}

function renderCart() {
  cartList.innerHTML = "";

  if (cart.length === 0) {
    cartList.innerHTML = "<p class='muted'>Carrito vacío</p>";
    cartTotal.innerText = "S/ 0.00";
    if (cartCount) cartCount.innerText = "0";
    return;
  }

  cart.forEach(item => {
    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <div class="cart-info">
        <div class="cart-title">${item.title}</div>
        <div class="cart-controls">
          <button class="btn-qty" data-action="minus" data-id="${item.id}">-</button>
          <span class="cart-qty">${item.qty}</span>
          <button class="btn-qty" data-action="plus" data-id="${item.id}">+</button>
          <span class="cart-subtotal">S/ ${(item.price * item.qty).toFixed(2)}</span>
          <button class="btn-remove" data-id="${item.id}">x</button>
        </div>
      </div>
    `;
    cartList.appendChild(div);
  });

  const { total, count } = calculateCart();
  cartTotal.innerText = `S/ ${total.toFixed(2)}`;
  if (cartCount) cartCount.innerText = count.toString();

  // Eventos de + / - cantidad
  const qtyButtons = cartList.querySelectorAll(".btn-qty");
  qtyButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-action");
      const id = parseInt(btn.getAttribute("data-id"));
      if (action === "plus") updateQuantity(id, 1);
      if (action === "minus") updateQuantity(id, -1);
    });
  });

  // Evento de eliminar
  const removeButtons = cartList.querySelectorAll(".btn-remove");
  removeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.getAttribute("data-id"));
      removeFromCart(id);
    });
  });
}

/* ================================
   🧹 BOTÓN VACIAR CARRITO
================================= */
if (emptyCartBtn) {
  emptyCartBtn.addEventListener("click", () => {
    const sure = confirm("¿Seguro que deseas vaciar el carrito?");
    if (sure) {
      emptyCart();
    }
  });
}
/* ================================
    🔄 CARRUSEL DEL HERO
================================= */
document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;

  let current = 0;

  const showSlide = (index) => {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === index);
    });
  };

  // Cambia de imagen cada 5 segundos
  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 5000);
});

/* ================================
   🧾 BOTÓN COMPRAR (WHATSAPP)
================================= */
if (buyBtn) {
  buyBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío. Agrega productos antes de comprar 😊");
      return;
    }

    const { total } = calculateCart();

    let message = "Hola, quiero hacer este pedido en F Chic House:%0A%0A";

    cart.forEach(item => {
      const subtotal = (item.price * item.qty).toFixed(2);
      message += `• ${item.title} x${item.qty} - S/ ${subtotal}%0A`;
    });

    message += `%0ATotal: S/ ${total.toFixed(2)}%0A%0A`;
    message += `Datos para el envío:%0A`;
    message += `Nombre:%0ADirección:%0AMétodo de pago:%0A`;

    // ⚠️ Cambia este número por tu número real de WhatsApp (con código de país)
    const phone = "51907732032";

    const url = `https://wa.me/${phone}?text=${message}`;
    window.open(url, "_blank");
  });
}

/* ================================
   INICIO
================================= */
loadCart();
renderProducts();
renderCart();
