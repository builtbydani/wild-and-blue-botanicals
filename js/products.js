// =============== CATEGORIES ===============
const categories = [
    {
        id: "balm",
        eyebrow: "For your body",
        title: "Balms & Butters"
    },
    {
        id: "facial-oil",
        eyebrow: "For your face",
        title: "Facial Oils",
        intro: {
            heading: "Facial Oils vs Facial Serums",
            text: "Often you'll see these terms used interchangeably but there are differences.<br> They do work together but at different times in the skincare routine.",
            compare: [
                { label: "Serums", text: "Are typically water-based, and used after a moisturizer. They absorb quickly and carry the active ingredients below the surface to tackle specific issues like dullness, dehydration, or uneven texture." },
                { label: "Oils", text: "Think of facial oils as a protective coat, the final step in the skincare routine. They mimic your skin's natural lipids to strengthen your moisture barrier, smooth dry patches, and prevent the water from your serum and moisturizer from evaporating." }
            ]
        }
    }
];

// =============== PRODUCTS ===============
// Optional fields:
// subtitle, tagline, intro, sections, benefitsTitle,
// benefits, use, caution, badge, available (false = can't order yet)
const products = [
    // ---------- BALMS & BUTTERS ----------
    {
        id: "queen-bee-balm",
        name: "Queen Bee Balm",
        subtitle: "Intimate Skin Care",
        category: "balm",
        size: "2.75 oz / 78g",
        price: 25,
        image: "images/products/queen-bee-balm.jpg",
        tagline: "Tend to your throne with a veil of gold",
        intro: "Queen Bee Balm is a gentle, hormone-free intimate skincare balm crafted to nourish, soften, and soothe delicate vaginal tissues. Formulated without essential oils, synthetic fragrances, or harsh additives. This rich botanical blend melts into a protective, golden veil that helps relieve everyday dryness, comforts irritated skin and menopausal dryness.",
        benefits: [
            { label: "Organic Sea Buckthorn Oil", text: "Naturally rich in omega fatty acids and antioxidants, giving the balm its signature golden hue while supporting delicate tissue restoration." },
            { label: "Shea Butter & Beeswax", text: "Create a breathable, protective barrier that locks in lasting moisture without feeling heavy." },
            { label: "Extra Virgin Olive & Sweet Almond Oils", text: "Cold-pressed, deeply conditioning plant oils that calm friction and nourish sensitive skin." },
            { label: "Vitamin E", text: "Helps soothe dryness while naturally protecting the freshness of the botanical oils." }
        ],
        use: { title: "How to Use", text: "Warm a small amount between your clean, dry fingertips until it softens into a silky oil, then smooth gently over external intimate areas. May be used as a daily self-care ritual or as needed for soothing relief and restoration." },
        caution: "Not compatible with latex (oil-based formulas can weaken latex condoms and diaphragms).",
        ingredients: "Extra Virgin Olea Europaea (Olive) Oil, Prunus Dulcis (Sweet Almond) Oil, Butyrospermum Parkii (Shea) Butter, Cera Alba (Beeswax), Organic Hippophae Rhamnoides (Sea Buckthorn) Oil, Honey, Tocopherol (Vitamin E).",
        storage: "For external use only. Keep out of reach of children, avoid contact with eyes. As with all botanical blends, please perform a patch test before full use. Because this product is water-free, it has a shelf life of 6–12 months when stored in a cool, dry place."
    },
    {
        id: "citrus-grove-butter",
        name: "Citrus Grove Body Butter",
        category: "balm",
        size: "2.75 oz / 78g",
        price: 25,
        image: "images/products/citrus-grove-body-butter.jpg",
        tagline: "Step into a sun-drenched orchard with this rich, deeply moisturizing body butter crafted to soften dry skin without leaving a heavy or greasy residue.",
        sections: [
            { title: "The Experience", text: "Formulated with velvety Mango and Cocoa seed butters, this decadent blend melts effortlessly on contact, locking in moisture with cold-pressed Coconut and Sweet Almond oils. A touch of organic Arrowroot powder gives the butter a silky, satin-like finish that absorbs quickly—leaving your skin nourished, smooth, and touchably soft." },
            { title: "The Scent", text: "Bright, zesty notes of Grapefruit, Sweet Orange, and Lime awaken the senses, grounded by a crisp, woodsy hint of Cypress essential oil for a clean, refreshing finish." }
        ],
        benefitsTitle: "Key Benefits",
        benefits: [
            { label: "Deep Hydration", text: "Mango and Cocoa butters help repair and protect dry, rough skin." },
            { label: "Silky, Non-Greasy Feel", text: "Arrowroot powder absorbs excess oil for a smooth, velvety finish." },
            { label: "Uplifting Aromatherapy", text: "Pure essential oils deliver a natural, energizing scent with zero synthetic fragrance." }
        ],
        use: { title: "How to Use", text: "Warm a small scoop between your palms until it melts into a rich oil, then massage generously into dry skin. For maximum hydration, apply right after a warm shower while skin is still slightly damp." },
        ingredients: "Mangifera Indica (Mango) Seed Butter, Theobroma Cacao (Cocoa) Seed Butter, Cocos Nucifera (Coconut) Oil, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Maranta Arundinacea (Arrowroot) Root Powder, Tocopherol (Vitamin E), Citrus Paradisi (Grapefruit) Peel Oil, Citrus Sinensis (Sweet Orange) Peel Oil, Citrus Aurantifolia (Lime) Oil, Cupressus Sempervirens (Cypress) Leaf Oil.",
        storage: "For external use only. Keep out of reach of children, avoid contact with eyes or sensitive mucous membranes. As with all botanical blends, please perform a patch test before full use. Because this product is water-free, it has a shelf life of 6–12 months when stored in a cool, dry place."
    },
    {
        id: "mag-balm",
        name: "Cooling Magnesium Balm",
        category: "balm",
        size: "2.75 oz / 78g",
        price: 28,
        image: "images/products/magnesium-balm.jpg",
        intro: "Soothe overworked muscles and cool tired tension with this rich, double-strength botanical emulsion crafted to deliver concentrated topical magnesium alongside time-tested herbal relief. Whipped in small batches, this creamy balm melts effortlessly into the skin—providing an immediate, refreshing cooling sensation without leaving a sticky or salty residue.",
        sections: [
            { title: "The Experience", text: "Unlike watery magnesium sprays that can dry out or sting the skin, our velvety emulsion cushions your skin in nourishing Mango and Shea butters paired with slow-infused Arnica oil. As you massage it in, crisp Peppermint and calming Lavender essential oils work together to cool, comfort, and unwind sore areas." }
        ],
        benefits: [
            { label: "Double-Strength Magnesium (Zechstein Magnesium Chloride & Magnesium Sulfate)", text: "A potent dual-mineral blend absorbed topically to ease muscle tightness, cramps, and post-activity fatigue." },
            { label: "Arnica Montana Infused in Sweet Almond Oil", text: "Slow-steeped to draw out Arnica's traditional soothing properties for tired joints and bruised or overworked muscles." },
            { label: "Mango & Shea Butters with Beeswax", text: "Create a rich, creamy emulsion that locks in hydration and offers a smooth glide for targeted massage." },
            { label: "Peppermint & Lavender Essential Oils", text: "Deliver a crisp cooling sensation while calming both physical tension and the senses." }
        ],
        use: { title: "How to Use", text: "Scoop a small amount with clean, dry fingers and massage generously into sore shoulders, calves, feet, or lower back after a long day, workout, or before bed. Tip: A light tingling sensation is normal when first applying concentrated magnesium." },
        ingredients: "Magnesium Chloride (Zechstein), Magnesium Sulfate (Epsom Salt), Mangifera Indica (Mango) Seed Butter, Butyrospermum Parkii (Shea) Butter, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Arnica Montana Flower Extract, Cera Alba (Beeswax), Aqua (Water), Lavandula Angustifolia (Lavender) Oil, Mentha Piperita (Peppermint) Oil, Tocopherol (Vitamin E).",
        storage: "For external use only. Keep out of reach of children, avoid contact with eyes or sensitive mucous membranes. As with all botanical blends, please perform a patch test before full use. Because this product is water-based it has a shorter shelf life of 3 months when stored in a cool, dry place."
    },
    {
        id: "apotek-balm",
        name: "Apotek Winter Body Balm",
        category: "balm",
        badge: "Seasonal favorite",
        size: "2.75 oz / 78g",
        price: 25,
        image: "images/products/apotek-winter-body-balm.jpg",
        intro: "Named for the Scandinavian word for apothecary, Apotek is a rich, comforting winter balm crafted to shield and nourish dry skin against freezing winds and parched indoor heat.",
        sections: [
            { title: "The Experience", text: "Formulated with deeply conditioning Cocoa and Mango seed butters alongside cold-pressed Sweet Almond oil, this dense, protective balm melts on contact to lock in lasting hydration. A touch of Arrowroot powder ensures a smooth, velvety finish—giving your skin a breathable barrier without feeling greasy." },
            { title: "The Scent", text: "Crisp, clearing notes of Eucalyptus, Peppermint, Laurel Leaf, and Melaleuca blend seamlessly with warm, spiced Cardamom and bright Lemon peel for an invigorating, sauna-inspired aroma." }
        ],
        benefits: [
            { label: "Cocoa & Mango Seed Butters", text: "Deliver intense, emollient moisture to rescue chapped, windburned, or winter-dry skin." },
            { label: "Sweet Almond Oil & Vitamin E", text: "Soften rough patches while supporting skin recovery and keeping the botanical oils fresh." },
            { label: "Arrowroot Powder", text: "Absorbs excess oil for a silky, non-greasy finish that layers comfortably under winter clothing." },
            { label: "Laurel Leaf, Eucalyptus, Peppermint, Cardamom, Melaleuca & Lemon Peel Essential Oils", text: "Create a crisp, warming, and restorative winter scent profile." }
        ],
        use: { title: "How to Use", text: "Warm a small scoop between your palms until it softens into a rich oil, then massage generously into dry hands, elbows, heels, or anywhere exposed to harsh winter weather." },
        ingredients: "Theobroma Cacao (Cocoa) Seed Butter, Mangifera Indica (Mango) Seed Butter, Prunus Amygdalus Dulcis (Sweet Almond) Oil, Maranta Arundinacea (Arrowroot) Root Powder, Tocopherol (Vitamin E), Laurus Nobilis (Laurel) Leaf Oil, Eucalyptus Globulus Leaf Oil, Mentha Piperita (Peppermint) Oil, Elettaria Cardamomum (Cardamom) Seed Oil, Melaleuca Alternifolia (Tea Tree) Leaf Oil, Citrus Limon (Lemon) Peel Oil.",
        storage: "For external use only. Keep out of reach of children, avoid contact with eyes or sensitive mucous membranes. As with all botanical blends, please perform a patch test before full use. Because this product is water-free, it has a shelf life of 6–12 months when stored in a cool, dry place."
    },

    // ---------- FACIAL OILS ----------
    {
        id: "secret-garden",
        name: "Secret Garden",
        subtitle: "Botanical Facial Daytime Oil",
        category: "facial-oil",
        size: "1 fl oz / 30 ml",
        price: 25,
        image: "images/products/secret-garden-facial-oil.jpg",
        tagline: "Floral magic meets the lightweight luxury of apricot and jojoba. A garden of youth suspended in nature's finest oils.",
        sections: [
            { title: "The Story", text: "Secret Garden is a restorative daytime facial elixir crafted from slow-infused elderflower, rose, and calendula petals steeped in a velvety base of lightweight jojoba and apricot kernel oils. Enhanced with nutrient-rich rosehip seed oil, antioxidant Vitamin E, and pure essential oils of helichrysum, lavender, and sweet orange, this golden blend absorbs effortlessly to feed your skin and lock in hydration." }
        ],
        benefits: [
            { label: "Calendula-Infused Jojoba Oil", text: "Mimics the skin's natural sebum for balanced, non-greasy hydration while calendula soothes and calms." },
            { label: "Rose & Elderflower-Infused Apricot Kernel Oil", text: "Softens and brightens delicate facial skin with gentle, antioxidant-rich floral compounds." },
            { label: "Rosehip Seed Oil & Vitamin E", text: "Packed with essential fatty acids and antioxidants to support elasticity, nourish the skin barrier, and maintain oil freshness." },
            { label: "Helichrysum, Lavender & Sweet Orange Essential Oils", text: "Renowned for their skin-rejuvenating properties and delicate, uplifting floral-citrus aroma." }
        ],
        use: { title: "The Ritual", text: "A little goes a long way. Warm 2–3 drops between your palms, then press gently and upward onto your face and décolleté. Use it as the final step in your morning skincare routine to lock in deep hydration—or wear alone for a dewy, natural finish." },
        ingredients: "Simmondsia Chinensis (Jojoba) Seed Oil, Calendula Officinalis Flower Extract, Prunus Armeniaca (Apricot) Kernel Oil, Rosa Centifolia (Rose) Flower Extract, Sambucus Nigra (Elderflower) Extract, Rosa Canina (Rosehip) Seed Oil, Tocopherol (Vitamin E), Helichrysum Italicum Flower Oil, Citrus Sinensis (Sweet Orange) Peel Oil, Lavandula Angustifolia (Lavender) Oil.",
        storage: "For external use only. Keep out of reach of children, avoid contact with eyes or sensitive mucous membranes. As with all botanical blends, please perform a patch test before full use. Because this product is water-free, it has a shelf life of 6–12 months when stored in a cool, dry place."
    },
    {
        id: "nordic-bloom",
        name: "Nordic Bloom",
        subtitle: "Replenish & Repair Facial Oil",
        category: "facial-oil",
        badge: "Available soon",
        available: false,
        size: "1 fl oz / 30 ml",
        price: 25,
        image: "",
        tagline: "Cold-climate botanicals meet deep lipid restoration to calm, nourish, and revive dry, mature, or sensitive skin.",
        sections: [
            { title: "The Story", text: "Inspired by the resilient botanical traditions of Scandinavia, Nordic Bloom is a deeply restorative facial oil designed to repair a compromised moisture barrier. Anchored by lipid-rich Jojoba, Evening Primrose, Rosehip, and golden Sea Buckthorn oils, this blend is elevated with German Chamomile essential oil—creating a soothing, antioxidant-packed elixir that comforts redness, softens fine lines, and restores lasting suppleness." }
        ],
        benefitsTitle: "Ingredients & Benefits",
        benefits: [
            { label: "Jojoba Oil", text: "Mimics the skin's natural sebum to soften rough texture and lock in hydration without feeling heavy." },
            { label: "Evening Primrose Oil", text: "Delivers gamma-linolenic acid (GLA), an essential fatty acid that helps calm irritation, improve moisture retention, and support skin elasticity." },
            { label: "Rosehip Seed Oil", text: "Supplies natural vitamins A and C alongside essential fatty acids to brighten dullness, support healthy cell turnover, and soften the look of fine lines." },
            { label: "Sea Buckthorn Oil", text: "Rich in antioxidants and rare omega-7 (palmitoleic acid) to deeply nourish dry patches and visibly reduce redness." },
            { label: "German Blue Chamomile Essential Oil", text: "Native to Northern Europe this deep-blue oil calms inflammation and supports gentle skin regeneration without stinging." },
            { label: "Lemon Essential Oil", text: "Rich in limonene and natural antioxidants, lemon oil helps to brighten and cut through excess surface oil for a radiant-looking complexion." },
            { label: "Juniper Berry Essential Oil", text: "Contains compounds that offer antibacterial, anti-inflammatory properties, helping to calm redness and mild surface irritation." },
            { label: "Vitamin E", text: "Acts as a protective antioxidant to shield the skin barrier from environmental stressors while keeping the delicate plant oils fresh." }
        ],
        use: { title: "The Ritual", text: "Warm 2–3 drops between your palms, then press gently and massage upward onto clean skin across the face, neck, and décolleté. Ideal as an evening treatment or whenever your skin needs extra protection against harsh, dry weather. (Note: Because Sea Buckthorn and German Chamomile are richly pigmented, warm thoroughly in your hands before pressing into skin so the natural hue absorbs cleanly)." },
        ingredients: "Simmondsia Chinensis (Jojoba) Seed Oil, Oenothera Biennis (Evening Primrose) Oil, Rosa Canina (Rosehip) Seed Oil, Hippophae Rhamnoides (Sea Buckthorn) Fruit Oil, Tocopherol (Vitamin E), Matricaria Recutita (German Blue Chamomile) Flower Oil, Citrus Limon (Lemon) Peel Oil, Juniperus Communis (Juniper) Fruit Oil.",
        storage: "For external use only. Keep out of reach of children, avoid contact with eyes or sensitive mucous membranes. As with all botanical blends, please perform a patch test before full use. Because this product is water-free, it has a shelf life of 6–12 months when stored in a cool, dry place."
    }
];

const LEAF_SVG = `
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M20 36V8"/>
        <path d="M20 14c-6 0-9-4-9-8 5 0 9 3 9 8z"/>
        <path d="M20 14c6 0 9-4 9-8-5 0-9 3-9 8z"/>
        <path d="M20 24c-6 0-10-4-10-9 6 0 10 4 10 9z"/>
        <path d="M20 24c6 0 10-4 10-9-6 0-10 4-10 9z"/>
    </svg>`;

// page elements
const sectionsEl = document.getElementById("product-sections");
const modal = document.getElementById("product-modal");
const modalImg = modal.querySelector(".modal-img");
const modalDetails = modal.querySelector(".modal-details");

categories.forEach((cat, i) => {
    const section = document.createElement("section");
    section.className = i % 2 === 1 ? "section section-alternate" : "section";
    section.innerHTML = `
        <div class="container">
            <div class="category-head">
                <p class="eyebrow">${cat.eyebrow}</p>
                <h2>${cat.title}</h2>
                ${categoryIntroHTML(cat.intro)}
            </div>
            <div class="product-grid"></div>
        </div>`;

    const grid = section.querySelector(".product-grid");
    products
        .filter((p) => p.category === cat.id)
        .forEach((p) => grid.appendChild(makeTile(p)));

    sectionsEl.appendChild(section);
});

function categoryIntroHTML(intro) {
    if (!intro) return "";
    const cards = intro.compare
        .map((c) => `<div class="compare-card"><h4>${c.label}</h4><p>${c.text}</p></div>`)
        .join("");
    return `
        <div class="category-intro-block">
            <h3>${intro.heading}</h3>
            <p>${intro.text}</p>
            <div class="compare">${cards}</div>
        </div>`;
}

function makeTile(product) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "product-tile";

    const picture = product.image
        ? `<img src="${product.image}" alt="${product.name}" loading="lazy">`
        : `<span class="tile-placeholder">${LEAF_SVG}<span>${product.name}</span><small>Photo coming soon</small></span>`;

    tile.innerHTML = `
        ${picture}
        <span class="tile-label">${product.name}</span>
        ${product.badge ? `<span class="tile-badge">${product.badge}</span>` : ""}
    `;
    tile.addEventListener("click", () => openProduct(product));
    return tile;
}

function openProduct(product) {
    modal.classList.toggle("no-image", !product.image);
    if (product.image) {
        modalImg.src = product.image;
        modalImg.alt = product.name;
    }
    modalDetails.innerHTML = buildDetails(product);
    
    const addBtn = modalDetails.querySelector("#add-to-order");
    if (addBtn) {
        addBtn.addEventListener("click", () => {
            const qty = Math.max(1, parseInt(modalDetails.querySelector("#qty-input").value, 10) || 1);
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
    if (product.subtitle) html += `<p class="modal-tagline">${product.subtitle}</p>`;
    if (product.tagline)  html += `<p class="modal-quote">${product.tagline}</p>`;

    html += orderBoxHTML(product);

    if (product.intro) html += `<p class="modal-intro">${product.intro}</p>`;

    (product.sections || []).forEach((s) => {
        html += `<h3>${s.title}</h3><p>${s.text}</p>`;
    });

    if (product.benefits) {
        html += `<h3>${product.benefitsTitle || "Key Ingredients & Benefits"}</h3><ul class="modal-highlights">`;
        product.benefits.forEach((b) => {
            html += `<li><strong>${b.label}:</strong> ${b.text}</li>`;
        });
        html += `</ul>`;
    }

    if (product.use) html += `<h3>${product.use.title}</h3><p>${product.use.text}</p>`;

    // Product-specific warnings stay visible, not tucked away
    if (product.caution) {
        html += `<div class="note product-caution"><p><strong>Caution:</strong> ${product.caution}</p></div>`;
    }

    // <details> is a built-in click-to-open section, no JS needed
    if (product.ingredients) {
        html += `<details class="modal-more"><summary>Full ingredients</summary><p>${product.ingredients}</p></details>`;
    }
    if (product.storage) {
        html += `<details class="modal-more"><summary>Caution &amp; storage</summary><p>${product.storage}</p></details>`;
    }

    return html;
}

function orderBoxHTML(product) {
    if (!product.price) return "";

    const priceLine = `<p class="order-price">${formatMoney(toCents(product.price))} <span>· ${product.size}</span></p>`;

    if (product.available === false) {
        return `<div class="order-box">${priceLine}<p class="order-soon">Available soon. Check back to order!</p></div>`;
    }

    return `
        <div class="order-box">
            ${priceLine}
            <div class="order-row">
                <label for="qty-input" class="visually-hidden">Quantity</label>
                <input type="number" id="qty-input" value="1" min="1" max="${MAX_QTY}">
                <button type="button" class="btn btn-solid" id="add-to-order">Add to order</button>
            </div>
        </div>`;
}

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
});