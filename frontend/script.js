let cart = [], total = 0, selectedFood = "", selectedPrice = 0;
window.addEventListener("DOMContentLoaded", () => {
  const user = getUser();
  if (user) {
    document.querySelectorAll(".nav-links li").forEach(li => { if (li.innerText.includes("Login") || li.innerText.includes("Register")) li.style.display = "none"; });
    const nav = document.querySelector(".nav-links");
    if (nav) { const g = document.createElement("li"); g.innerHTML = `<span style="color:#ff6b35;font-weight:600">Hi, ${user.name}</span>`; nav.appendChild(g); const l = document.createElement("li"); l.innerHTML = `<a href="#" onclick="logoutUser()">Logout</a>`; nav.appendChild(l); }
  }
});
function getToken() { return localStorage.getItem("token"); }
function getUser() { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } }
function logoutUser() { localStorage.removeItem("token"); localStorage.removeItem("user"); window.location.reload(); }
function addToCart(name, price) { cart.push({ name, price }); total += price; updateCartUI(); alert(name + " added to cart!"); }
function updateCartUI() { const el = document.getElementById("cart-count"); if (el) el.innerText = cart.length; }
function openCart() { let html = ""; cart.forEach((item, i) => { html += `${i+1}. ${item.name} - $${item.price}<br>`; }); html += `<hr><b>Total: $${total}</b>`; document.getElementById("cartModalBody").innerHTML = html; document.getElementById("cartModal").style.display = "block"; }
function closeCart() { document.getElementById("cartModal").style.display = "none"; }
function filterFood(category) { document.querySelectorAll(".food-card").forEach(card => { card.style.display = category === "all" || card.classList.contains(category) ? "block" : "none"; }); }
function searchFood() { const input = document.getElementById("searchInput").value.toLowerCase(); document.querySelectorAll(".food-card").forEach(card => { card.style.display = input === "" || card.innerText.toLowerCase().includes(input) ? "block" : "none"; }); }
function openLogin() { document.getElementById("loginModal").style.display = "flex"; document.getElementById("registerModal").style.display = "none"; }
function closeLogin() { document.getElementById("loginModal").style.display = "none"; }
function openRegister() { document.getElementById("registerModal").style.display = "flex"; document.getElementById("loginModal").style.display = "none"; }
function closeRegister() { document.getElementById("registerModal").style.display = "none"; }
async function loginUser() {
  const email = document.getElementById("loginEmail").value.trim(), password = document.getElementById("loginPassword").value.trim();
  if (!email || !password) { alert("Please fill in all fields."); return; }
  try { const res = await fetch("http://localhost:5000/api/auth/login", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ email, password }) }); const data = await res.json(); if (res.ok) { localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); alert("Welcome back, " + data.user.name + "!"); closeLogin(); window.location.reload(); } else alert(data.message || "Login failed."); } catch { alert("Cannot connect to server!"); }
}
async function registerUser() {
  const name = document.getElementById("regName").value.trim(), email = document.getElementById("regEmail").value.trim(), password = document.getElementById("regPassword").value.trim();
  if (!name || !email || !password) { alert("Please fill in all fields."); return; }
  try { const res = await fetch("http://localhost:5000/api/auth/register", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ name, email, password }) }); const data = await res.json(); if (res.ok) { localStorage.setItem("token", data.token); localStorage.setItem("user", JSON.stringify(data.user)); alert("Welcome, " + data.user.name + "!"); closeRegister(); window.location.reload(); } else alert(data.message || "Registration failed."); } catch { alert("Cannot connect to server!"); }
}
function openOrderFromHero() { selectedFood = ""; selectedPrice = 0; document.getElementById("orderFoodName").innerText = "Select a food from menu"; document.getElementById("orderQty").value = 1; document.getElementById("orderAddress").value = ""; document.getElementById("orderModal").style.display = "flex"; }
function openOrder(name, price) { selectedFood = name; selectedPrice = price; document.getElementById("orderFoodName").innerText = name + " - $" + price; document.getElementById("orderQty").value = 1; document.getElementById("orderAddress").value = ""; document.getElementById("orderModal").style.display = "flex"; }
function closeOrder() { document.getElementById("orderModal").style.display = "none"; }
async function submitOrder() {
  const qty = parseInt(document.getElementById("orderQty").value), address = document.getElementById("orderAddress").value.trim();
  if (!qty || !address) { alert("Please fill in all fields."); return; }
  if (!selectedFood) { alert("Please select a food item first."); return; }
  const token = getToken();
  if (!token) { alert("Please login first!"); closeOrder(); openLogin(); return; }
  try { const res = await fetch("http://localhost:5000/api/orders", { method:"POST", headers:{"Content-Type":"application/json","Authorization":"Bearer "+token}, body: JSON.stringify({ foodName:selectedFood, quantity:qty, price:selectedPrice, deliveryAddress:address }) }); const data = await res.json(); if (res.ok) { alert("Order Placed!\nFood: " + selectedFood + "\nQty: " + qty + "\nTotal: $" + (selectedPrice*qty) + "\nAddress: " + address); closeOrder(); } else alert(data.message || "Order failed."); } catch { alert("Cannot connect to server!"); }
}
