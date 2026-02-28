function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function renderCart(){
  const list = $("#cartList");
  const totalEl = $("#totalVal");
  const cart = getCart();
  const items = Object.entries(cart);

  if (items.length === 0){
    list.innerHTML = `
      <div class="card-surface">
        <h2>Your cart is empty</h2>
        <p>Add something tasty from the menu.</p>
        <div style="margin-top:12px;">
          <a class="btn btn-primary" href="index.html">Go to menu</a>
        </div>
      </div>
    `;
    totalEl.textContent = EUR.format(0);
    return;
  }

  let total = 0;
  list.innerHTML = items.map(([id, qty]) => {
    const p = findProduct(id);
    if (!p) return "";
    const sub = p.price * qty;
    total += sub;

    return `
      <div class="cart-item">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" />
        <div>
          <div class="title">${escapeHtml(p.name)}</div>
          <div class="muted">${escapeHtml(p.desc)}</div>
          <div style="margin-top:8px; display:flex; gap:10px; flex-wrap:wrap; align-items:center;">
            <div class="qty">
              <button type="button" data-dec="${p.id}">−</button>
              <span>${qty}</span>
              <button type="button" data-inc="${p.id}">+</button>
            </div>
            <a class="btn btn-ghost btn-small" href="product.html?id=${encodeURIComponent(p.id)}">View</a>
            <button class="btn btn-ghost btn-small" type="button" data-remove="${p.id}">Remove</button>
          </div>
        </div>
        <div class="right">
          <b>${EUR.format(sub)}</b>
          <small style="color:var(--muted);">(${EUR.format(p.price)} each)</small>
        </div>
      </div>
    `;
  }).join("");

  totalEl.textContent = EUR.format(total);

  // bind buttons
  $all("[data-inc]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-inc");
      changeCartQty(id, 1);
      renderCart();
    });
  });
  $all("[data-dec]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-dec");
      changeCartQty(id, -1);
      renderCart();
    });
  });
  $all("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-remove");
      removeFromCart(id);
      renderCart();
    });
  });
}

function openPay(){
  const modal = $("#payModal");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closePay(){
  const modal = $("#payModal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function formatCardNumber(input){
  const digits = input.value.replace(/\D/g, "").slice(0,16);
  const parts = digits.match(/.{1,4}/g) || [];
  input.value = parts.join(" ");
}
function formatExp(input){
  const digits = input.value.replace(/\D/g, "").slice(0,4);
  if (digits.length <= 2) input.value = digits;
  else input.value = digits.slice(0,2) + "/" + digits.slice(2);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();

  $("#clearBtn").addEventListener("click", () => {
    setCart({});
    renderCart();
  });

  // Pay buttons
  const payBtn = $("#payBtn");
  const payBtn2 = $("#payBtn2");
  payBtn.addEventListener("click", () => {
    if (cartCount() === 0) return alert("Your cart is empty.");
    openPay();
  });
  payBtn2.addEventListener("click", () => {
    if (cartCount() === 0) return alert("Your cart is empty.");
    openPay();
  });

  // Modal close
  $("#closePay").addEventListener("click", closePay);
  $("#payModal").addEventListener("click", (e) => {
    if (e.target.id === "payModal") closePay();
  });

  // Payment form demo
  const form = $("#payForm");
  const number = form.elements["number"];
  const exp = form.elements["exp"];
  const cvc = form.elements["cvc"];

  number.addEventListener("input", () => formatCardNumber(number));
  exp.addEventListener("input", () => formatExp(exp));
  cvc.addEventListener("input", () => {
    cvc.value = cvc.value.replace(/\D/g, "").slice(0,4);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Very basic validation (demo)
    const total = cartTotal();
    closePay();
    alert(`Payment successful (demo)\n\nCharged: ${EUR.format(total)}\n\nThank you!`);
    setCart({});
    renderCart();
  });

  // ESC to close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePay();
  });
});