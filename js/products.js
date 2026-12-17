const categoryIntros = {
    "facial-oil": "Each ingredient in my facial oils plays a precise role in how the formula feels and functions on your skin and specific skin type."
};

const categoryCare = {
    balm: {
        title: "Important information regarding Body Butters & Balms",
        text: "Our Body Butters and Balms are made with natural oils and butters that are formulated to be semi-soft solid at room temperature. They melt instantly when applied to the skin. With that in mind in warm environments melting may occur. This does not affect the quality or moisturizing properties of the butter, it is still fine to use. They're made without chemicals or preservatives and have a shelf life of 6-12 months. To keep fresh, avoid water contact and store in a cool place or refrigerate during warmer months."
    }
};

const products = [
    {
        id: "mag-balm",
        name: "Magnesium Balm",
        size: "3 oz",
        price: 35,
        tagline: "Nourish + Relax + Restore",
        category: "balm",
        image: "images/products/magnesium-balm.jpg",
        sections: [
            { title: "The Story", text: "Topical application of Magnesium balm is a targeted approach to relieve muscle tension and encourage relaxation. This balm is formulated with an emollient base of arnica infused natural oils, shea and mango butters, beeswax and essential oils to soften and hydrate the skin." },
            { title: "The Ritual", text: "Warm a small amount between your palms and apply to tight calves, shoulders, or post-workout muscles to help ease local tension and stiffness. Applying to the feet or legs before bed is a popular routine to help calm restless or cramping muscles overnight." },
            { title: "Ingredients", text: "Magnesium Chloride (Zechstein), Magnesium sulfate (Epsom), Mangifera indica (Mango) Butter, Butyrospermum Parkii (Shea) Butter, Arnica Montana infused in Prunus dulcis (Sweet Almond) Oil, Cera Alba (Beeswax), Lavender EO, Peppermint EO, Tocopherol (Vitamin E)." },
            { title: "Note", text: "For external use only. Keep away from eyes. Patch test before first use: apply a small amount to your inner wrist and wait 24 hours. Store in a cool, dark place and use within 6 to 12 months or refrigerate to extend shelf life." }
        ]
    },

    // More info coming soon:
    { 
        id: "queen-bee-balm",
        name: "Queen Bee Balm",
        size: "3oz",
        price: 30,
        tagline: "Intimate Skin Care", 
        category: "balm", 
        image: "images/products/queen-bee-balm.jpg" 
    },

    { 
        id: "citrus-grove-butter",
        name: "Citrus Grove Body Butter",
        size: "1.76oz",
        price: 25, 
        tagline: "", 
        category: "balm", 
        image: "images/products/citrus-grove-body-butter.jpg" 
    },

    { 
        id: "apotek-balm",
        name: "Apotek Winter Body Balm",
        size: "2.75oz",
        price: 30,
        tagline: "Cocoa Butter + Eucalyptus + Cardamom",
        category: "balm", 
        image: "images/products/apotek-winter-body-balm.jpg" 
    },

    // Face oils
    {
        id: "secret-garden",
        name: "Secret Garden",
        size: "1 fl oz",
        price: 25,
        tagline: "Daily Facial Oil",
        category: "facial-oil",
        image: "images/products/secret-garden-facial-oil.jpg",
        intro: "Secret Garden Daily Facial Oil combines barrier-supporting oils with soothing botanical infusions and regenerative extracts to hydrate, calm redness, and improve skin tone and elasticity.",
        highlights: [
            { label: "Best suited for", text: "Dry, mature, sensitive, or redness-prone skin." },
            { label: "Texture & Absorption", text: "Medium-lightweight; the apricot kernel and rosehip oils help the richer jojoba oil sink in smoothly." }
        ],
        sections: [
            { title: "The Ritual", text: "Timing is everything. Secret Garden works with your moisturizer and is used as a final step to lock in hydration. Warm several drops between palms and pat gently onto the face and neck after moisturizer." },
            { title: "Ingredients", text: "Jojoba oil infused with calendula flowers, Apricot kernel oil infused with rose petals and Elderflowers, Rosehipseed oil, Helichrysum Essential Oil" },
            { title: "Note", text: "Patch test before first use: apply a small amount to your inner wrist and wait 24 hours. For external use only. Keep away from eyes. Store in a cool, dark place; use within 1 year or refrigerate to extend shelf life." }
        ]
    }
];

// page elements
const grid = document.getElementById("product-grid");
const modal = document.getElementById("product-modal");
const modalImg = modal.querySelector(".modal-img");
const modalDetails = modal.querySelector(".modal-details");

// grid
products.forEach((product) => {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "product-tile";
    tile.innerHTML = `
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="tile-label">${product.name}</span>
        ${product.sections ? "" : '<span class="tile-badge">Details soon</span>'}
    `;
    tile.addEventListener("click", () => openProduct(product));
    grid.appendChild(tile);
});

function openProduct(product) {
    modalImg.src = product.image;
    modalImg.alt = product.name;
    modalDetails.innerHTML = buildDetails(product);
    
    const addBtn = modalDetails.querySelector("#add-to-order");
    if (addBtn) {
        addBtn.addEventListener("click", () => {
            const qty = parseInt(modalDetails.querySelector("#qty-input").value, 10) || 1;
            addToCart(product.id, qty);
            addBtn.textContent = "Added ✓";
            setTimeout(() => (addBtn.textContent = "Add to order"), 1500);
        });
    }

    modal.showModal();
    modalDetails.scrollTop = 0;
    modal.querySelector(".modal-inner").scrollTop = 0;
}

function buildDetails(product) {
    let html = `<h2>${product.name}</h2>`;
    if (product.tagline) html += `<p class="modal-tagline">${product.tagline}</p>`;

    if (product.price) {
        html += `
            <div class="order-box">
                <p class="order-price">${formatMoney(toCents(product.price))} <span>· ${product.size}</span></p>
                <div class="order-row">
                    <label for="qty-input" class="visually-hidden">Quantity</label>
                    <input type="number" id="qty-input" value="1" min="1" max="${MAX_QTY}">
                    <button type="button" class="btn btn-solid" id="add-to-order">Add to order</button>
                </div>
            </div>
        `;
    }

    const intro = categoryIntros[product.category];
    if (intro) html += `<p class="category-intro">${intro}</p>`;

    if (!product.sections) {
        html += `
            <div class="coming-soon">
                <span class="cs-flourish" aria-hidden="true">❦</span>
                <p class="cs-title">Coming soon...</p>
                <p class="cs-text">The full story behind this one is still steeping. Check back soon!</p>
            </div>`;
    } else {
        if (product.intro) html += `<p class="modal-intro">${product.intro}</p>`;
        if (product.highlights) {
            html += `<ul class="modal-highlights">`;
            product.highlights.forEach((h) => {
                html += `<li><strong>${h.label}:</strong> ${h.text}</li>`;
            });
            html += `</ul>`;
        }
        product.sections.forEach((s) => {
            html += `<h3>${s.title}</h3><p>${s.text}</p>`;
        });
    }

    const care = categoryCare[product.category];
    if (care) html += `<aside class="care-note"><h4>${care.title}</h4><p>${care.text}</p></aside>`;

    return html;
}

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
});