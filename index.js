const DEFAULT_VISIBLE = 3;

function escapeHtml(str){
  return String(str)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function productCardHTML(p){
  return `
    <article class="product-card" role="link" tabindex="0" data-id="${p.id}">
      <div class="product-media">
        <img src="${p.img}" alt="${escapeHtml(p.name)}" loading="lazy" />
        <span class="tag">${escapeHtml(p.tag)}</span>
        <span class="price-pill">${EUR.format(p.price)}</span>
      </div>
      <div class="product-body">
        <h3>${escapeHtml(p.name)}</h3>
        <div class="desc">${escapeHtml(p.desc)}</div>
        <div style="display:flex; gap:10px; margin-top:6px;">
          <a class="btn btn-primary btn-small" href="product.html?id=${encodeURIComponent(p.id)}" onclick="event.stopPropagation()">View</a>
          <button class="btn btn-ghost btn-small" type="button" data-action="quickAdd" onclick="event.stopPropagation()">Quick add</button>
        </div>
      </div>
    </article>
  `;
}

function attachHandlers(scopeEl){
  // scopeEl = grid element where cards were inserted
  scopeEl.querySelectorAll(".product-card").forEach(card => {
    const id = card.dataset.id;

    card.addEventListener("click", () => {
      window.location.href = `product.html?id=${encodeURIComponent(id)}`;
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        window.location.href = `product.html?id=${encodeURIComponent(id)}`;
      }
    });

    const quickBtn = card.querySelector('[data-action="quickAdd"]');
    if (quickBtn){
      quickBtn.addEventListener("click", () => {
        addToCart(id, 1);
        quickBtn.textContent = "Added ✓";
        setTimeout(()=> quickBtn.textContent = "Quick add", 900);
      });
    }
  });
}

function renderCategory(cat){
  const list = CATALOG.filter(p => p.category === cat);

  const gridMain = document.getElementById(`grid-${cat}`);
  const gridMore = document.getElementById(`grid-${cat}-more`);
  const moreWrap = document.getElementById(`more-${cat}`);
  const btn = document.querySelector(`button[data-toggle="${cat}"]`);

  if (!gridMain || !gridMore || !moreWrap || !btn) return;

  // split
  const mainItems = list.slice(0, DEFAULT_VISIBLE);
  const moreItems = list.slice(DEFAULT_VISIBLE);

  gridMain.innerHTML = mainItems.map(productCardHTML).join("");
  gridMore.innerHTML = moreItems.map(productCardHTML).join("");

  attachHandlers(gridMain);
  attachHandlers(gridMore);

  // if nothing to show in "more" - disable button
  if (moreItems.length === 0){
    btn.textContent = "No more items";
    btn.disabled = true;
    btn.style.opacity = "0.6";
    btn.style.cursor = "not-allowed";
    return;
  }

  // initial collapsed state
  moreWrap.classList.remove("open");
  moreWrap.style.maxHeight = "0px";
  moreWrap.setAttribute("aria-hidden", "true");
  btn.textContent = `Show more (${moreItems.length})`;
  btn.dataset.open = "0";

  btn.addEventListener("click", () => toggleMore(cat));
}

function toggleMore(cat){
  const moreWrap = document.getElementById(`more-${cat}`);
  const btn = document.querySelector(`button[data-toggle="${cat}"]`);
  const gridMore = document.getElementById(`grid-${cat}-more`);

  if (!moreWrap || !btn || !gridMore) return;

  const isOpen = btn.dataset.open === "1";

  if (!isOpen){
    // open
    moreWrap.classList.add("open");
    moreWrap.setAttribute("aria-hidden", "false");

    // set max-height to real content height for smooth animation
    const h = gridMore.scrollHeight + 24; // small extra padding
    moreWrap.style.maxHeight = h + "px";

    btn.dataset.open = "1";
    btn.textContent = "Hide";
  } else {
    // close
    moreWrap.style.maxHeight = "0px";
    moreWrap.setAttribute("aria-hidden", "true");
    moreWrap.classList.remove("open");

    btn.dataset.open = "0";

    // restore label with count
    const total = CATALOG.filter(p => p.category === cat).length;
    const rest = Math.max(0, total - DEFAULT_VISIBLE);
    btn.textContent = `Show more (${rest})`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  ["rolls","nigiri","sets","drinks"].forEach(renderCategory);
});