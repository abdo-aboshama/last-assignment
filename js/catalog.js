const PRODUCTS = [
    {
        id: "p1",
        name: "لوحة تطوير ESP32 WiFi + Bluetooth",
        cat: "boards",
        price: 290,
        img: "images/prod-esp32.webp",
        tag: "Boards",
        tagClass: "tag-cyan",
        desc: "متحكم لاسلكي مدمج مثالي لمشاريع إنترنت الأشياء والتحكم عن بعد.",
    },
    {
        id: "p2",
        name: "حزمة حساسات بيئية متكاملة",
        cat: "sensors",
        price: 185,
        img: "images/prod-sensors.webp",
        tag: "Sensors",
        tagClass: "tag-violet",
        desc: "تتضمن حساسات مسافة، رطوبة، حرارة، وحركة مع أسلاك توصيل.",
    },
    {
        id: "p3",
        name: "وحدة طاقة وكابلات اختبار",
        cat: "power",
        price: 650,
        img: "images/prod-power.webp",
        tag: "Power",
        tagClass: "tag-ok",
        desc: "حل عملي لتغذية النماذج الأولية واختبار التوصيلات بأمان.",
    },
    {
        id: "p4",
        name: "مالتيميتر رقمي ZOTEK ZT101 True RMS",
        cat: "power",
        price: 890,
        img: "images/prod-logic.webp",
        tag: "Measurement",
        tagClass: "tag-cyan",
        desc: "جهاز قياس جهد، تيار، ومقاومة مع أطراف فحص دقيقة للمعامل.",
    },
];
document.addEventListener("DOMContentLoaded", () => {
    const grid = document.getElementById("productsGrid");
    const searchInput = document.getElementById("productSearch");
    const filterBtns = document.querySelectorAll("#catFilter [data-cat]");
    const noResults = document.getElementById("noResults");
    let activeCat = "all";
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get("cat");
    if (catParam) {
        activeCat = catParam;
        filterBtns.forEach((btn) => {
            btn.classList.toggle("is-active", btn.dataset.cat === catParam);
        });
    }
    const render = () => {
        const q = searchInput.value.trim().toLowerCase();
        const filtered = PRODUCTS.filter((p) => {
            const matchCat = activeCat === "all" || p.cat === activeCat;
            const matchQuery = p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
            return matchCat && matchQuery;
        });
        noResults.style.display = filtered.length === 0 ? "block" : "none";
        grid.innerHTML = filtered
        .map(
            (p) => `
                <article class="card">
                    <div class="card-img-wrap">
                        <img src="${p.img}" alt="${p.name}" />
                    </div>
                    <span class="tag ${p.tagClass}">${p.tag}</span>
                    <h3 style="font-size: 1.15rem; margin-top: 0.5rem;"><a href="product.html?id=${p.id}">${p.name}</a></h3>
                    <p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1.2rem;">${p.desc}</p>
                    <div class="card-meta">
                        <span class="price">${p.price} ج.م</span>
                        <button type="button" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.88rem;" data-add-id="${p.id}">إضافة 🛒</button>
                    </div>
                </article>
            `
        )
        .join("");
        grid.querySelectorAll("[data-add-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const p = PRODUCTS.find((item) => item.id === btn.dataset.addId);
                if (p) {
                    window.VoltCart.add({ id: p.id, name: p.name, price: p.price, img: p.img, quantity: 1 });
                    btn.textContent = "تمت الإضافة ✓";
                    btn.style.backgroundColor = "var(--status-ok)";
                    setTimeout(() => {
                        btn.textContent = "إضافة 🛒";
                        btn.style.backgroundColor = "";
                    }, 1200);
                }
            });
        });
    };
    searchInput.addEventListener("input", render);
    filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterBtns.forEach((b) => b.classList.remove("is-active"));
            btn.classList.add("is-active");
            activeCat = btn.dataset.cat;
            render();
        });
    });
    render();
});