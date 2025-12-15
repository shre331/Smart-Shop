let cart = JSON.parse(localStorage.getItem("cart")) || [];

const products = [
  // 👕 CLOTHING
  {
    id: 1,
    name: "T-Shirt",
    price: 499,
    category: "clothing",
    img: "https://www.3sixteen.com/cdn/shop/products/2211-NOV-3sixteen-PLAIN-TEE-WHITE-FRONT.jpg?v=1668095424&width=900&utm_source=chatgpt.com",
  },

  {
    id: 2,
    name: "Jeans",
    price: 1299,
    category: "clothing",
    img: "https://m.media-amazon.com/images/I/81UYuuQrFlL._AC_UY1000_.jpg?utm_source=chatgpt.com",
  },
  {
    id: 3,
    name: "Jacket",
    price: 2499,
    category: "clothing",
    img: "https://images.openai.com/static-rsc-1/Vmh1czl_0OzUv2XJRKMNn7-5AVmRoIGu3jykm8xRCSG7wtg-0FsoXEsO5cDnjHDrMxLJQUb4LhgrPfzC8ddkLoFb_zM0HXjQwhQBDs4sMnq5O4-xXpXack3OHuYeNukLr371lo3XSiExQGhq9MiT9w?utm_source=chatgpt.com",
  },

  // 👗 WOMEN FASHION
  {
    id: 4,
    name: "Women Dress",
    price: 1899,
    category: "women",
    img: "https://photos.peopleimages.com/picture/202304/2818838-woman-studio-portrait-and-marketing-hand-with-smile-yellow-fashion-dress.-model-clothes-and-happy-with-copy-space-beauty-and-product-placement-with-open-palm-isolated-on-a-png-background-fit_400_400.jpg?utm_source=chatgpt.com",
  },
  {
    id: 5,
    name: "Kurti",
    price: 999,
    category: "women",
    img: "https://tse1.mm.bing.net/th/id/OIP.PxyPu2y4_7e91w277ULu0AHaK0?cb=ucfimg2&ucfimg=1&utm_source=chatgpt.com&w=474&h=379&c=7&p=0",
  },
  {
    id: 6,
    name: "Women Top",
    price: 799,
    category: "women",
    img: "https://m.media-amazon.com/images/I/71EngCCooCL._AC_UY1000_.jpg?utm_source=chatgpt.com",
  },
  {
    id: 7,
    name: "Women Jeans",
    price: 1499,
    category: "women",
    img: "https://m.media-amazon.com/images/I/71tDZdGeOPL._AC_UY350_.jpg?utm_source=chatgpt.com",
  },
  {
    id: 8,
    name: "Saree",
    price: 2499,
    category: "women",
    img: "https://m.media-amazon.com/images/I/71P-9j1cEwL._AC_UY1000_.jpg?utm_source=chatgpt.com",
  },

  // 👟 FOOTWEAR
  {
    id: 9,
    name: "Running Shoes",
    price: 1999,
    category: "footwear",
    img: "https://previews.123rf.com/images/photog2112/photog21120904/photog2112090400003/4706599-pair-of-running-shoes-on-a-white-background.jpg?utm_source=chatgpt.com",
  },

  {
    id: 10,
    name: "Women Heels",
    price: 2199,
    category: "footwear",
    img: "https://m.media-amazon.com/images/I/91RAMmrvONL._AC_UY900_.jpg?utm_source=chatgpt.com",
  },
  {
    id: 11,
    name: "Sneakers",
    price: 2799,
    category: "footwear",
    img: "https://m.media-amazon.com/images/I/71qJMuVRanL._AC_UY900_.jpg?utm_source=chatgpt.com",
  },

  // 📱 ELECTRONICS
  {
    id: 12,
    name: "Smart Watch",
    price: 2999,
    category: "electronics",
    img: "https://istarmax.com/wp-content/uploads/2024/04/Starmax-Product-Range-Summer-2024-2.png?utm_source=chatgpt.com",
  },

  {
    id: 13,
    name: "Headphones",
    price: 1499,
    category: "electronics",
    img: "https://m.media-amazon.com/images/I/71sBygGN7TL.jpg?utm_source=chatgpt.com",
  },

  {
    id: 14,
    name: "Smartphone",
    price: 15999,
    category: "electronics",
    img: "https://tse1.mm.bing.net/th/id/OIP.bk1f-Y1nHZK5TXNpLE1iLAHaEK?cb=ucfimg2&ucfimg=1&utm_source=chatgpt.com&w=474&h=379&c=7&p=0",
  },
  {
    id: 15,
    name: "Laptop",
    price: 45999,
    category: "electronics",
    img: "https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/laptop-13-ocean-render-compare-fy25?scl=1&utm_source=chatgpt.com",
  },

  // 🎒 ACCESSORIES
  {
    id: 16,
    name: "Backpack",
    price: 999,
    category: "accessories",
    img: "https://i0.wp.com/kyleeannphotography.com/wp-content/uploads/2025/01/White-Background-Photography-Bag-Product-Pictures_0002.jpg?resize=800%2C800&ssl=1&utm_source=chatgpt.com",
  },
  {
    id: 17,
    name: "Women Handbag",
    price: 1799,
    category: "accessories",
    img: "https://m.media-amazon.com/images/I/71vPWm9bnrL._AC_UY300_.jpg?utm_source=chatgpt.com",
  },
];

/* ---------- RENDER PRODUCTS ---------- */
function renderProducts(list) {
  const container = document.getElementById("products");
  container.innerHTML = "";

  list.forEach((p) => {
    container.innerHTML += `
      <div class="card">
        <div class="wishlist">❤️</div>

        <img src="${p.img}" alt="${p.name}">

        <h4>${p.name}</h4>

        <p class="rating">⭐⭐⭐⭐☆</p>

        <p class="price">₹${p.price}</p>

        <button onclick="addToCart(${p.id})">Add to Cart</button>

        <button class="quick-btn" onclick="quickView(${p.id})">
          Quick View
        </button>
      </div>
    `;
  });
}

/* ---------- CART ---------- */
function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const item = cart.find((c) => c.id === id);

  if (item) item.qty++;
  else cart.push({ ...product, qty: 1 });

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added to cart");
}

updateCartCount();

/* ---------- FILTER ---------- */
function filter(cat) {
  if (cat === "all") renderProducts(products);
  else renderProducts(products.filter((p) => p.category === cat));
}

/* ---------- SEARCH ---------- */
document.getElementById("search")?.addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  renderProducts(products.filter((p) => p.name.toLowerCase().includes(value)));
});

/* ---------- CART PAGE ---------- */
function displayCart() {
  const container = document.getElementById("cartItems");
  if (!container) return;

  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    container.innerHTML += `
      <div class="cart-item">
        <strong>${item.name}</strong> - ₹${item.price}

        <div class="qty">
          <button onclick="changeQty(${index}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${index}, 1)">+</button>
        </div>

        <button class="remove-btn" onclick="removeItem(${index})">
          Remove
        </button>
      </div>
    `;
  });

  document.getElementById("total").innerText = "Total: ₹" + total;
}

function changeQty(index, change) {
  cart[index].qty += change;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

function update(i, change) {
  cart[i].qty += change;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}
function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}

function addToCart(id) {
  const product = products.find((p) => p.id === id);
  const item = cart.find((i) => i.id === id);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

displayCart();
updateCartCount();

/* ---------- CHECKOUT ---------- */
function placeOrder(e) {
  e.preventDefault();
  localStorage.removeItem("cart");
  window.location.href = "success.html";
}

/* ---------- INIT ---------- */
renderProducts(products);
displayCart();

function updateCartCount() {
  document.getElementById("cartCount").innerText = cart.length;
}

function sortProducts(type) {
  let sorted = [...products];

  if (type === "low") sorted.sort((a, b) => a.price - b.price);
  if (type === "high") sorted.sort((a, b) => b.price - a.price);

  renderProducts(sorted);
}

function quickView(id) {
  const product = products.find((p) => p.id === id);

  document.getElementById("modalImg").src = product.img;
  document.getElementById("modalName").innerText = product.name;
  document.getElementById("modalPrice").innerText = "₹" + product.price;

  document.getElementById("modalAddBtn").onclick = () => {
    addToCart(product.id);
    closeModal();
  };

  document.getElementById("quickModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("quickModal").style.display = "none";
}
function loadSummary() {
  const itemsBox = document.getElementById("summaryItems");
  const totalBox = document.getElementById("summaryTotal");

  // This page is not checkout page
  if (!itemsBox || !totalBox) return;

  let total = 0;
  itemsBox.innerHTML = "";

  if (cart.length === 0) {
    itemsBox.innerHTML = "<p>Your cart is empty</p>";
    totalBox.innerText = "0";
    return;
  }

  cart.forEach((item) => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    itemsBox.innerHTML += `
      <p>${item.name} × ${item.qty} — ₹${itemTotal}</p>
    `;
  });

  totalBox.innerText = total;
}

function toggleTheme() {
  document.body.classList.toggle("dark");
}
