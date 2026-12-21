// ====== SETTINGS =======
const WEB3FORMS_KEY = "7db9b2f5-1dc7-448c-bf5e-bdbbd3c7f54c";
const CART_KEY = "wb-cart";
const MAX_QTY = 2;

// ==== MONEY HELPERS ====
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
function formatMoney(cents) { return money.format(cents / 100); }
function toCents(dollars) { return Math.round(dollars * 100); }

// ====== CART DATA ======
let cart = loadCart();

function loadCart() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(CART_KEY)); }
    catch { saved = null; }

    // Rebuild a clean cart: only known, orderable products and whole numbers 1–MAX_QTY
    const clean = {};
    if (saved && typeof saved === "object") {
        for (const [id, qty] of Object.entries(saved)) {
            const n = parseInt(qty, 10);
            const orderable = products.some((p) => p.id === id && p.price && p.available !== false);
            if (orderable && n > 0) clean[id] = Math.min(n, MAX_QTY);
        }
    }
    return clean;
}
function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {}
    renderCart();
}

function addToCart(id, qty) {
    setQty(id, (cart[id] || 0) + qty); 
}

function setQty(id, qty) {
    if (qty <= 0) delete cart[id];
    else cart[id] = Math.min(qty, MAX_QTY);
    saveCart();
}

function cartLines() {
    return Object.entries(cart)
        .map(([id, qty]) => ({ product: products.find((p) => p.id === id), qty }))
        .filter((line) => line.product && line.product.price && line.product.available !== false);
}
function cartTotalCents() {
    return cartLines().reduce((sum, l) => sum + toCents(l.product.price) * l.qty, 0);
}
function cartCount() {
    return cartLines().reduce((sum, l) => sum + l.qty, 0);
}

// ======= PAGE ELEMENTS =======
const cartButton  = document.getElementById("cart-button");
const cartCountEl = document.getElementById("cart-count");
const cartModal   = document.getElementById("cart-modal");
const cartView    = document.getElementById("cart-view");
const cartThanks  = document.getElementById("cart-thanks");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const orderForm   = document.getElementById("order-form");
const submitBtn   = orderForm.querySelector('button[type="submit"]');
const orderStatus = document.getElementById("order-status");

// ====== CART RENDERING =======
function renderCart() {
    const lines = cartLines();
    const count = cartCount();

    cartCountEl.textContent = count;
    cartButton.hidden = count === 0;
    submitBtn.disabled = lines.length === 0;
    cartTotalEl.textContent = formatMoney(cartTotalCents());

    if (lines.length === 0) {
        cartItemsEl.innerHTML = `<li class="cart-empty">Your order is empty.</li>`;
        return;
    }

    cartItemsEl.innerHTML = lines.map(({ product, qty }) => {
        const each = toCents(product.price);
        return `
            <li class="cart-line">
                <img src="${product.image}" alt="">
                <div>
                    <p class="cart-line-name">${product.name}</p>
                    <p class="cart-line-size">${product.size} · ${formatMoney(each)} each</p>
                </div>
                <div class="cart-qty">
                    <button type="button" data-id="${product.id}" data-change="-1" aria-label="One less ${product.name}">-</button>
                    <span>${qty}</span>
                    <button type="button" data-id="${product.id}" data-change="1" aria-label="One more ${product.name}">+</button>
                </div>
                <p class="cart-line-total">${formatMoney(each * qty)}</p>
            </li>
        `;
    }).join("");
}

cartItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-id]");
    if (!btn) return;
    const id = btn.dataset.id;
    setQty(id, (cart[id] || 0) + Number(btn.dataset.change));
});

// ========= OPEN / CLOSE =========
cartButton.addEventListener("click", () => {
    cartView.hidden = false;
    cartThanks.hidden = true;
    orderStatus.textContent = "";
    cartModal.showModal();
});
cartModal.querySelector(".modal-close").addEventListener("click", () => cartModal.close());
cartModal.addEventListener("click", (e) => {
    if (e.target === cartModal) cartModal.close();
});
document.getElementById("thanks-close").addEventListener("click", () => cartModal.close());

// ========= ORDER EMAIL ==========
function makeOrderId(name) {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const initials = name.trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase();
    return `WB-${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}-${initials}`;
}

function orderSummaryText() {
    const lines = cartLines().map(({ product, qty }) => {
        const each = toCents(product.price);
        return `${qty} x ${product.name} (${product.size}) @ ${formatMoney(each)} = ${formatMoney(each * qty)}`;
    });
    return [...lines, "", `Estimated total: ${formatMoney(cartTotalCents())}`].join("\n");
}

orderForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (cartLines().length === 0) return;

    const data = Object.fromEntries(new FormData(orderForm));
    const orderId = makeOrderId(data.name);

    const payload = {
        access_key: WEB3FORMS_KEY,
        subject: `New order ${orderId} from ${data.name}`,
        from_name: "Wild & Blue Botanicals",
        replyto: data.email,
        botcheck: data.botcheck,
        "Order number": orderId,
        "Name": data.name,
        "Email": data.email,
        "Phone": data.phone || "(not given)",
        "City": data.city,
        "Order": orderSummaryText(),
        "Notes": data.notes || "(none)"
    };

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    orderStatus.textContent = "";

    try {
        const raw = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
        });
        const result = await raw.json();
        if (!result.success) throw new Error(result.message);

        document.getElementById("thanks-order-id").textContent = orderId;
        cart = {};
        saveCart();
        orderForm.reset();
        cartView.hidden = true;
        cartThanks.hidden = false;
        cartModal.querySelector(".cart-inner").scrollTop = 0;
    } catch (err) {
        console.error(err);
        orderStatus.textContent = 
            "Sorry, your order did not go through. Please try again, or email info@wildandblue.org";
    } finally {
        submitBtn.textContent = "Send my order";
        submitBtn.disabled = cartLines().length === 0;
    }
});

renderCart();