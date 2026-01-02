/************ DEFAULT MENU ************/
const defaultMenu = {
  "Hot Coffee": [
    { name: "Espresso", price: 90, img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&q=80" },
    { name: "Americano", price: 120, img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80" },
    { name: "Cappuccino", price: 150, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80" },
    { name: "Latte", price: 140, img: "https://images.unsplash.com/photo-1521305916504-4a1121188589?w=800&q=80" },
    { name: "Mocha", price: 160, img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80" },
    { name: "Flat White", price: 150, img: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80" }
  ],
  "Tea & Other Drinks": [
    { name: "Masala Chai", price: 80, img: "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800&q=80" },
    { name: "Green Tea", price: 70, img: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80" },
    { name: "Lemon Tea", price: 75, img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80" }
  ],
  "Snacks & Bakery": [
    { name: "Cookies", price: 50, img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=80" },
    { name: "Brownies", price: 120, img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80" },
    { name: "Cake Slice", price: 150, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80" }
  ],
  "Desserts": [
    { name: "Muffins", price: 140, img: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=800&q=80" },
    { name: "Cupcakes", price: 130, img: "https://images.unsplash.com/photo-1519869325930-281384150729?w=800&q=80" },
    { name: "Waffle", price: 160, img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=800&q=80" }
  ]
};

/************ SAFE LOAD ************/
let menuData = JSON.parse(localStorage.getItem("menu"));
if (!menuData) {
  menuData = JSON.parse(JSON.stringify(defaultMenu));
  localStorage.setItem("menu", JSON.stringify(menuData));
}

let cart = [];
let sales = JSON.parse(localStorage.getItem("sales")) || { orders: 0, revenue: 0 };

const menuEl = document.getElementById("menu");
const cartEl = document.getElementById("cartItems");
const totalEl = document.getElementById("total");

/************ RENDER MENU ************/
function renderMenu() {
  menuEl.innerHTML = "";
  for (let cat in menuData) {
    let html = `<div class="category"><h2>${cat}</h2><div class="items">`;
    menuData[cat].forEach(item => {
      html += `
        <div class="card">
          <img src="${item.img}">
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
          <button onclick="addToCart('${item.name}',${item.price})">Add to Cart</button>
        </div>`;
    });
    html += "</div></div>";
    menuEl.innerHTML += html;
  }
}
renderMenu();

/************ CART ************/
function addToCart(name, price) {
  const found = cart.find(i => i.name === name);
  found ? found.qty++ : cart.push({ name, price, qty: 1 });
  renderCart();
}

function renderCart() {
  cartEl.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price * item.qty;
    cartEl.innerHTML += `
      <div class="cart-item">
        <strong>${item.name}</strong>
        <div class="qty">
          <button onclick="changeQty(${i},-1)">-</button>
          ${item.qty}
          <button onclick="changeQty(${i},1)">+</button>
        </div>
        ₹${item.price * item.qty}
        <button class="remove-btn" onclick="removeItem(${i})">Remove</button>
      </div>`;
  });
  totalEl.innerText = total;
}

function changeQty(i, d) {
  cart[i].qty += d;
  if (cart[i].qty <= 0) cart.splice(i, 1);
  renderCart();
}

function removeItem(i) {
  cart.splice(i, 1);
  renderCart();
}

function clearCart() {
  cart = [];
  renderCart();
}

/************ PAYMENT ************/
function payNow() {
  if (!cart.length) return alert("Cart is empty");
  const amount = cart.reduce((s, i) => s + i.price * i.qty, 0);
  sales.orders++;
  sales.revenue += amount;
  localStorage.setItem("sales", JSON.stringify(sales));
  alert("Payment Successful");
  clearCart();
}

function printBill() {
  window.print();
}

/************ MANAGE MENU ************/
function openManageMenu() {
  menuModal.style.display = "block";
  renderManageList();
}

function renderManageList() {
  manageList.innerHTML = "";
  for (let c in menuData) {
    menuData[c].forEach((item, i) => {
      manageList.innerHTML += `
        <div class="manage-item">
          <span>${item.name} ₹${item.price}</span>
          <button class="delete-btn" onclick="deleteItem('${c}',${i})">Delete</button>
        </div>`;
    });
  }
}

function addMenuItem() {
  if (!itemName.value || !itemPrice.value || !itemImg.value) return;
  menuData[itemCategory.value].push({
    name: itemName.value,
    price: Number(itemPrice.value),
    img: itemImg.value
  });
  localStorage.setItem("menu", JSON.stringify(menuData));
  renderMenu();
  renderManageList();
}

function deleteItem(c, i) {
  menuData[c].splice(i, 1);
  localStorage.setItem("menu", JSON.stringify(menuData));
  renderMenu();
  renderManageList();
}

function resetMenu() {
  menuData = JSON.parse(JSON.stringify(defaultMenu));
  localStorage.setItem("menu", JSON.stringify(menuData));
  renderMenu();
  renderManageList();
}

/************ SALES ************/
function openSales() {
  ordersCount.innerText = sales.orders;
  totalRevenue.innerText = sales.revenue;
  salesModal.style.display = "block";
}

function closeModal(e) {
  if (!e || e.target.classList.contains("modal")) {
    document.querySelectorAll(".modal").forEach(m => m.style.display = "none");
  }
}
