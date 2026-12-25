const PRODUCT_DETAILS = {
    p1: {
        id: "p1",
        name: "لوحة تطوير ESP32 WiFi + Bluetooth",
        price: 290,
        img: "images/prod-esp32.webp",
        tag: "Boards",
        desc: "متحكم لاسلكي مدمج مثالي لمشاريع إنترنت الأشياء والتحكم عن بعد.",
        specs: [
            "اتصال Wi-Fi وBluetooth مدمج",
            "دعم Arduino IDE وMicroPython",
            "منافذ GPIO متعددة للنماذج الأولية"
        ]
    },
    p2: {
        id: "p2",
        name: "حزمة حساسات بيئية متكاملة",
        price: 185,
        img: "images/prod-sensors.webp",
        tag: "Sensors",
        desc: "تتضمن حساسات مسافة، رطوبة، حرارة، وحركة مع أسلاك توصيل.",
        specs: [
            "حساسات قياس شائعة للمعامل",
            "كابلات توصيل جاهزة",
            "توافق مع ESP32 وArduino"
        ]
    },
    p3: {
        id: "p3",
        name: "وحدة طاقة وكابلات اختبار",
        price: 650,
        img: "images/prod-power.webp",
        tag: "Power",
        desc: "حل عملي لتغذية النماذج الأولية واختبار التوصيلات بأمان.",
        specs: [
            "تغذية مستقرة للتجارب",
            "أطراف توصيل عملية",
            "مناسب للمكاتب والمعامل"
        ]
    },
    p4: {
        id: "p4",
        name: "مالتيميتر رقمي ZOTEK ZT101 True RMS",
        price: 890,
        img: "images/prod-logic.webp",
        tag: "Measurement",
        desc: "جهاز قياس جهد، تيار، ومقاومة مع أطراف فحص دقيقة للمعامل.",
        specs: [
            "قراءة True RMS دقيقة",
            "أطراف فحص حمراء وسوداء",
            "شاشة واضحة وسهلة القراءة"
        ]
    }
};
document.addEventListener("DOMContentLoaded", () => {
    const id = new URLSearchParams(window.location.search).get("id") || "p1";
    const product = PRODUCT_DETAILS[id] || PRODUCT_DETAILS.p1;
    document.title = `${product.name} | ABDOMART`;
    document.getElementById("prodImage").src = product.img;
    document.getElementById("prodImage").alt = product.name;
    document.getElementById("prodTag").textContent = product.tag;
    document.getElementById("prodTitle").textContent = product.name;
    document.getElementById("prodPrice").textContent = `${product.price} ج.م`;
    document.getElementById("prodDesc").textContent = product.desc;
    document.getElementById("prodSpecs").innerHTML = product.specs
        .map((s) => `<li>${s}</li>`)
        .join("");
    const btn = document.getElementById("addToCartBtn");
    const qtyInput = document.getElementById("prodQty");
    btn.addEventListener("click", () => {
        const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
        window.VoltCart.add({
            id: product.id,
            name: product.name,
            price: product.price,
            img: product.img,
            quantity: qty
        });
        btn.textContent = "تمت الإضافة ✓";
        btn.style.backgroundColor = "var(--status-ok)";
        setTimeout(() => {
            btn.textContent = "إضافة إلى السلة 🛒";
            btn.style.backgroundColor = "";
        }, 1200);
    });
});