// Demo Products (আপনি পরবর্তীতে ছবি ও আসল দাম দিলে এগুলো আপডেট করা হবে)
const products = [
  {
    id: 1,
    name: "চাঁপাইনবাবগঞ্জের হিমসাগর আম",
    category: "mango",
    price: 120,
    unit: "প্রতি কেজি",
    badge: "কেমিকেল মুক্ত",
    image: "assets/banner-farm.jpg"
  },
  {
    id: 2,
    name: "দেশি খামারের গরু (লাইভ ওজন)",
    category: "livestock",
    price: 450,
    unit: "প্রতি কেজি",
    badge: "১০০% অর্গানিক",
    image: "assets/banner-livestock.jpg"
  },
  {
    id: 3,
    name: "দেশি হাঁস ও মুরগি",
    category: "poultry",
    price: 380,
    unit: "প্রতি কেজি",
    badge: "খামারজাত",
    image: "assets/banner-livestock.jpg"
  },
  {
    id: 4,
    name: "পুকুরের তাজা রুই ও কাতলা মাছ",
    category: "fish",
    price: 320,
    unit: "প্রতি কেজি",
    badge: "সতেজ",
    image: "assets/banner-farm.jpg"
  },
  {
    id: 5,
    name: "অর্গানিক লাউ ও শাকসবজি",
    category: "organic",
    price: 60,
    unit: "প্রতি কেজি",
    badge: "নিরাপদ",
    image: "assets/banner-farm.jpg"
  },
  {
    id: 6,
    name: "খামারের খাঁটি হলুদ ও আদা",
    category: "organic",
    price: 220,
    unit: "প্রতি কেজি",
    badge: "প্রাকৃতিক",
    image: "assets/banner-farm.jpg"
  },
  {
    id: 7,
    name: "উন্নত জাতের ছাগল (খাসি)",
    category: "livestock",
    price: 550,
    unit: "প্রতি কেজি",
    badge: "স্বাস্থ্যকর",
    image: "assets/banner-livestock.jpg"
  },
  {
    id: 8,
    name: "ল্যাংড়া ও আম্রপালি আম",
    category: "mango",
    price: 110,
    unit: "প্রতি কেজি",
    badge: "বাগান থেকে",
    image: "assets/banner-farm.jpg"
  }
];

let cart = [];
let currentCategory = "all";

// Render Products
function renderProducts(filter = "all", search = "") {
  const grid = document.getElementById("productGrid");
  const filtered = products.filter(p => {
    const matchCat = filter === "all" || p.category === filter;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p class="col-span-full text-center text-gray-500 py-10">দুঃখিত, কোনো পণ্য পাওয়া যায়নি।</p>`;
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="group bg-brand-cream rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition duration-300 flex flex-col">
      <div class="relative h-48 overflow-hidden bg-gray-200">
        <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        <span class="absolute top-3 left-3 bg-brand-green text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">${p.badge}</span>
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 class="font-bold text-gray-800 text-base mb-1">${p.name}</h3>
          <p class="text-xs text-gray-500 mb-3">${p.unit}</p>
        </div>
        <div class="flex items-center justify-between pt-3 border-t border-gray-200/70">
          <span class="text-lg font-extrabold text-brand-green">৳ ${p.price}</span>
          <button onclick="addToCart(${p.id})" class="bg-brand-orange hover:bg-brand-orangeDark text-white text-xs font-bold px-4 py-2 rounded-full transition shadow">
            + কার্টে যোগ করুন
          </button>
        </div>
      </div>
    </div>
  `).join("");
}

function filterCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll(".filter-btn").forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.classList.add("bg-brand-green", "text-white");
      btn.classList.remove("bg-gray-100", "text-gray-700");
    } else {
      btn.classList.remove("bg-brand-green", "text-white");
      btn.classList.add("bg-gray-100", "text-gray-700");
    }
  });
  renderProducts(cat, document.getElementById("searchInput")?.value || "");
}

// Cart Functions
function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  openCart();
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotal").textContent = `৳ ${total}`;

  const container = document.getElementById("cartItems");
  if (cart.length === 0) {
    container.innerHTML = `<div class="text-center text-gray-400 py-16">আপনার কার্ট বর্তমানে খালি।</div>`;
    return;
  }

  container.innerHTML = cart.map(item => `
    <div class="flex items-center gap-3 bg-brand-cream p-3 rounded-xl border border-gray-100">
      <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-lg object-cover" />
      <div class="flex-1">
        <h4 class="font-bold text-sm text-gray-800">${item.name}</h4>
        <p class="text-xs text-brand-green font-bold">৳ ${item.price} × ${item.qty}</p>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="updateQty(${item.id}, -1)" class="w-7 h-7 rounded-full bg-gray-200 hover:bg-gray-300 font-bold">-</button>
        <span class="text-sm font-bold">${item.qty}</span>
        <button onclick="updateQty(${item.id}, 1)" class="w-7 h-7 rounded-full bg-brand-green text-white font-bold">+</button>
      </div>
    </div>
  `).join("");
}

function checkoutWhatsApp() {
  if (cart.length === 0) {
    alert("দয়া করে আগে কার্টে পণ্য যোগ করুন।");
    return;
  }
  const lines = cart.map(i => `- ${i.name} (${i.qty}টি) = ৳${i.price * i.qty}`);
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const text = `আসসালামু আলাইকুম, আমি Al Barakah Agro Farm থেকে অর্ডার করতে চাই:\n${lines.join("\n")}\nসর্বমোট: ৳${total}`;
  window.open(`https://wa.me/8801704778571?text=${encodeURIComponent(text)}`, "_blank");
}

// Drawer & Menu Controls
const cartDrawer = document.getElementById("cartDrawer");
function openCart() { cartDrawer.classList.remove("hidden"); }
function closeCart() { cartDrawer.classList.add("hidden"); }

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("cartOverlay").addEventListener("click", closeCart);
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("mobileMenu").classList.toggle("hidden");
});
document.getElementById("searchInput")?.addEventListener("input", (e) => {
  renderProducts(currentCategory, e.target.value);
});

// Hero Slider
let slideIdx = 0;
const slides = document.querySelectorAll(".hero-slide");
function showSlide(idx) {
  slides.forEach((s, i) => {
    s.style.opacity = i === idx ? "1" : "0";
  });
}
document.getElementById("nextSlide").addEventListener("click", () => {
  slideIdx = (slideIdx + 1) % slides.length;
  showSlide(slideIdx);
});
document.getElementById("prevSlide").addEventListener("click", () => {
  slideIdx = (slideIdx - 1 + slides.length) % slides.length;
  showSlide(slideIdx);
});
setInterval(() => {
  slideIdx = (slideIdx + 1) % slides.length;
  showSlide(slideIdx);
}, 5000);

// Init
renderProducts();
updateCartUI();
