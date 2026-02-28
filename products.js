// Product catalog (edit freely)
const CATALOG = [
  // ===== Rolls (existing) =====
  {
    id: "p1",
    name: "California Roll",
    price: 7.90,
    category: "rolls",
    tag: "Classic",
    img: "california.avif",
    desc: "Crab, avocado, cucumber, sesame. A timeless favorite with a clean taste."
  },
  {
    id: "p2",
    name: "Spicy Tuna Roll",
    price: 8.60,
    category: "rolls",
    tag: "Hot",
    img: "spicy tuna roll.jpg",
    desc: "Tuna, spicy mayo, cucumber. Balanced heat and freshness."
  },
  {
    id: "p3",
    name: "Salmon Avocado Roll",
    price: 8.20,
    category: "rolls",
    tag: "Fresh",
    img: "salmon avocado.webp",
    desc: "Salmon, avocado, rice, nori. Smooth and rich texture."
  },

  // ===== Nigiri (existing) =====
  {
    id: "p4",
    name: "Salmon Nigiri (2pc)",
    price: 5.20,
    category: "nigiri",
    tag: "Top",
    img: "salmon nigiri.avif",
    desc: "Two pieces of salmon nigiri — clean, buttery bite."
  },
  {
    id: "p5",
    name: "Eel Nigiri (2pc)",
    price: 5.90,
    category: "nigiri",
    tag: "Sweet",
    img: "eel nigiri.avif",
    desc: "Unagi with sauce and sesame — sweet and savory."
  },
  {
    id: "p6",
    name: "Shrimp Nigiri (2pc)",
    price: 5.10,
    category: "nigiri",
    tag: "Classic",
    img: "shrimp nigiri.avif",
    desc: "Two pieces of shrimp nigiri — light and delicate."
  },

  // ===== Sets (existing) =====
  {
    id: "p7",
    name: "Sushi Set — Small",
    price: 18.90,
    category: "sets",
    tag: "Best",
    img: "sushi set small.avif",
    desc: "A mix of rolls and nigiri (12pc). Great for one."
  },
  {
    id: "p8",
    name: "Sushi Set — Medium",
    price: 26.90,
    category: "sets",
    tag: "Value",
    img: "medium sushi set.avif",
    desc: "A mix of rolls and nigiri (18pc). Perfect for two."
  },
  {
    id: "p9",
    name: "Sushi Set — Large",
    price: 34.90,
    category: "sets",
    tag: "Party",
    img: "big sushi set.webp",
    desc: "A mix of rolls and nigiri (24pc). Ideal for sharing."
  },

  // ===== Drinks (existing) =====
  {
    id: "p10",
    name: "Green Tea",
    price: 2.50,
    category: "drinks",
    tag: "Warm",
    img: "green tea.webp",
    desc: "Classic Japanese green tea — calm and aromatic."
  },
  {
    id: "p11",
    name: "Coca Cola",
    price: 2.20,
    category: "drinks",
    tag: "Cold",
    img: "coca cola.webp",
    desc: "Tasty sparkling water — crisp and refreshing."
  },
  {
    id: "p12",
    name: "Ginger Ale",
    price: 2.90,
    category: "drinks",
    tag: "Cold",
    img: "ginger ale.avif",
    desc: "Refreshing ginger soda — sweet with a bite."
  },

  // ===== Rolls (new x6) =====
  {
    id: "p13",
    name: "Philadelphia Roll",
    price: 9.20,
    category: "rolls",
    tag: "Creamy",
    img: "philadelphia.webp",
    desc: "Salmon, cream cheese, cucumber. Smooth and rich."
  },
  {
    id: "p14",
    name: "Dragon Roll",
    price: 10.90,
    category: "rolls",
    tag: "Special",
    img: "dragonroll.webp",
    desc: "Eel and cucumber inside, avocado on top, signature sauce."
  },
  {
    id: "p15",
    name: "Tempura Shrimp Roll",
    price: 9.60,
    category: "rolls",
    tag: "Crispy",
    img: "tempura shrimp.jpg",
    desc: "Crispy shrimp tempura, mayo, cucumber. Crunchy bite."
  },
  {
    id: "p16",
    name: "Vegetable Roll",
    price: 6.50,
    category: "rolls",
    tag: "Veggie",
    img: "vegetable.avif",
    desc: "Avocado, cucumber, carrot, sesame. Light and fresh."
  },
  {
    id: "p17",
    name: "Spicy Salmon Roll",
    price: 8.80,
    category: "rolls",
    tag: "Hot",
    img: "spicy salmon.webp",
    desc: "Salmon, spicy mayo, spring onion. Bold flavor."
  },
  {
    id: "p18",
    name: "Crunchy Crab Roll",
    price: 9.10,
    category: "rolls",
    tag: "Crunchy",
    img: "cruncy crab.jpg",
    desc: "Crab, avocado, crunchy topping. Extra texture."
  },

  // ===== Nigiri (new x6) =====
  {
    id: "p19",
    name: "Tuna Nigiri (2pc)",
    price: 5.60,
    category: "nigiri",
    tag: "Classic",
    img: "tuna nigiri.jpg",
    desc: "Two pieces of tuna nigiri — clean, tender bite."
  },
  {
    id: "p20",
    name: "Octopus Nigiri (2pc)",
    price: 5.40,
    category: "nigiri",
    tag: "Seafood",
    img: "octopus nigiri.webp",
    desc: "Two pieces of octopus nigiri — firm and fresh."
  },
  {
    id: "p21",
    name: "Sea Bass Nigiri (2pc)",
    price: 5.50,
    category: "nigiri",
    tag: "Fresh",
    img: "sea bass.jpg",
    desc: "Two pieces of sea bass nigiri — light and delicate."
  },
  {
    id: "p22",
    name: "Scallop Nigiri (2pc)",
    price: 6.40,
    category: "nigiri",
    tag: "Premium",
    img: "scallop nigiri.avif",
    desc: "Two pieces of scallop nigiri — sweet and silky."
  },
  {
    id: "p23",
    name: "Tamago Nigiri (2pc)",
    price: 4.40,
    category: "nigiri",
    tag: "Sweet",
    img: "tamago nigiri.jpg",
    desc: "Japanese omelet nigiri — soft and lightly sweet."
  },

  {
    id: "p24",
    name: "Salmon Aburi Nigiri (2pc)",
    price: 5.90,
    category: "nigiri",
    tag: "Seared",
    img: "aburi salmon nigiri.jpg",
    desc: "Lightly seared salmon nigiri — warm aroma, rich taste."
  },

  // ===== Sets (new x6) =====
  {
    id: "p25",
    name: "Rolls Set — 16pc",
    price: 24.90,
    category: "sets",
    tag: "Value",
    img: "rolls set 16pc.jpg",
    desc: "A balanced rolls-only set (16pc). Great variety."
  },
  {
    id: "p26",
    name: "Nigiri Set — 12pc",
    price: 23.90,
    category: "sets",
    tag: "Classic",
    img: "nigiri set.jpg",
    desc: "Chef-selected nigiri (12pc). Simple and elegant."
  },
  {
    id: "p27",
    name: "Family Set — 40pc",
    price: 54.90,
    category: "sets",
    tag: "Party",
    img: "sushi set 40pc.webp",
    desc: "Big set for sharing (40pc). Perfect for groups."
  },
  {
    id: "p28",
    name: "Salmon Lover Set — 22pc",
    price: 39.90,
    category: "sets",
    tag: "Salmon",
    img: "salmon lover set.jpg",
    desc: "A salmon-focused mix (22pc). Rich and satisfying."
  },
  {
    id: "p29",
    name: "Vegetarian Set — 18pc",
    price: 26.50,
    category: "sets",
    tag: "Veggie",
    img: "sushi vegetarian.jpg",
    desc: "Fresh veggie rolls & bites (18pc). Light and tasty."
  },
  {
    id: "p30",
    name: "Chef’s Choice Set — 28pc",
    price: 45.90,
    category: "sets",
    tag: "Special",
    img: "chefs choise.avif",
    desc: "A premium mix curated by the chef (28pc)."
  },

  // ===== Drinks (new x6) =====
  {
    id: "p31",
    name: "Fanta 330ml",
    price: 2.80,
    category: "drinks",
    tag: "Cold",
    img: "fanta.webp",
    desc: "Classic Fanta (330ml), served chilled."
  },
  {
    id: "p32",
    name: "Sprite 330ml",
    price: 2.80,
    category: "drinks",
    tag: "Cold",
    img: "sprite.webp",
    desc: "Crisp lemon-lime Sprite (330ml), served chilled."
  },
  {
    id: "p33",
    name: "Still Water 500ml",
    price: 1.90,
    category: "drinks",
    tag: "Cold",
    img: "still water.jpg",
    desc: "Still water (500ml), clean and refreshing."
  },
  {
    id: "p34",
    name: "Iced Green Tea",
    price: 3.10,
    category: "drinks",
    tag: "Iced",
    img: "iced green tea.jpg",
    desc: "Chilled green tea over ice — light and smooth."
  },
  {
    id: "p35",
    name: "Mango Juice 250ml",
    price: 3.30,
    category: "drinks",
    tag: "Juice",
    img: "mango juice.jpg",
    desc: "Sweet mango juice (250ml)."
  },
  {
    id: "p36",
    name: "Matcha",
    price: 3.50,
    category: "drinks",
    tag: "Special",
    img: "matcha.jpg",
    desc: "Refreshing Japanese-style tea — bright citrus."
  }
];

const CATEGORY_LABELS = {
  rolls: "Rolls",
  nigiri: "Nigiri",
  sets: "Sets",
  drinks: "Drinks"
};
function qs(name){
  const url = new URL(window.location.href);
  return url.searchParams.get(name);
}

document.addEventListener("DOMContentLoaded", () => {
  const id = qs("id");
  const p = findProduct(id);
  const wrap = document.getElementById("productWrap");

  if (!p){
    wrap.innerHTML = `
      <h2>Product not found</h2>
      <a href="index.html">Back</a>
    `;
    return;
  }

 let qty = 1;

wrap.innerHTML = `
  <div class="product-photo">
    <img src="${p.img}" alt="${p.name}" />
  </div>

  <div class="product-info">
  <h2>${p.name}</h2>

  <div class="kv">
    <span class="chip">${CATEGORY_LABELS[p.category]}</span>
    <span class="chip">${p.tag}</span>
    <span class="price">${EUR.format(p.price)}</span>
  </div>

  <p>${p.desc}</p>

  <!-- NEW EXTRA TEXT -->
  <div style="margin-top:10px; color:var(--muted); font-size:14px; line-height:1.6;">
    <p><strong>Ingredients:</strong> Fresh premium fish, sushi rice, nori, and seasonal vegetables.</p>
    <p><strong>Preparation time:</strong> 15–20 minutes.</p>
    <p><strong>Allergens:</strong> May contain fish, soy, sesame.</p>
  </div>

  <div style="
        margin-top:14px;
        padding:12px;
        background: rgba(215,38,43,.05);
        border:1px solid rgba(215,38,43,.15);
        border-radius:14px;
        font-size:14px;
      ">
    🚚 Free delivery on orders over €25.00  
    <br>
    ⭐ Rated 4.8/5 by our customers
  </div>

  <div class="row" style="margin-top:14px;">
    <div class="qty">
      <button type="button" id="decBtn">−</button>
      <span id="qtyVal">1</span>
      <button type="button" id="incBtn">+</button>
    </div>

    <button class="btn btn-primary" type="button" id="addBtn">
      Add to cart
    </button>
  </div>
</div>
`;

const qtyVal = document.getElementById("qtyVal");
const incBtn = document.getElementById("incBtn");
const decBtn = document.getElementById("decBtn");
const addBtn = document.getElementById("addBtn");

incBtn.addEventListener("click", () => {
  qty++;
  qtyVal.textContent = qty;
});

decBtn.addEventListener("click", () => {
  if (qty > 1){
    qty--;
    qtyVal.textContent = qty;
  }
});

addBtn.addEventListener("click", () => {
  addToCart(p.id, qty);
  addBtn.textContent = "Added ✓";
  setTimeout(() => {
    addBtn.textContent = "Add to cart";
  }, 1000);
});
});