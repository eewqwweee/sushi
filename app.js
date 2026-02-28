const EUR = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

function $(sel){ return document.querySelector(sel); }
function $all(sel){ return Array.from(document.querySelectorAll(sel)); }

function getCart(){
  try{
    return JSON.parse(localStorage.getItem("cart") || "{}");
  }catch{
    return {};
  }
}
function setCart(cart){
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}
function addToCart(id, qty){
  const cart = getCart();
  cart[id] = (cart[id] || 0) + qty;
  setCart(cart);
}
function removeFromCart(id){
  const cart = getCart();
  delete cart[id];
  setCart(cart);
}
function changeCartQty(id, delta){
  const cart = getCart();
  const next = (cart[id] || 0) + delta;
  if (next <= 0) delete cart[id];
  else cart[id] = next;
  setCart(cart);
}
function cartCount(){
  const cart = getCart();
  return Object.values(cart).reduce((s,v)=>s+v,0);
}
function updateCartBadge(){
  const badge = $("#cartCount");
  if (!badge) return;
  badge.textContent = String(cartCount());
}
function findProduct(id){
  return CATALOG.find(p => p.id === id) || null;
}
function cartTotal(){
  const cart = getCart();
  let total = 0;
  for (const [id, qty] of Object.entries(cart)){
    const p = findProduct(id);
    if (p) total += p.price * qty;
  }
  return total;
}

document.addEventListener("DOMContentLoaded", () => {
  updateCartBadge();
  const year = $("#year");
  if (year) year.textContent = String(new Date().getFullYear());
});