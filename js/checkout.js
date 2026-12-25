document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("checkoutForm");
    const successBox = document.getElementById("formSuccess");
    const setError = (id, msg) => {
        const errorEl = document.querySelector(`[data-error="${id}"]`);
        if (errorEl) errorEl.textContent = msg;
    };
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    const phoneRegex = /^01[0125][0-9]{8}$/;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        successBox.style.display = "none";
        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();
        const payment = document.getElementById("paymentMethod").value;
        let isValid = true;
        if (fullName.length < 6 || !fullName.includes(" ")) {
            setError("fullName", "يرجى كتابة الاسم ثنائيًا أو ثلاثيًا على الأقل.");
            isValid = false;
        } else {
            setError("fullName", "");
        }
        if (!emailRegex.test(email)) {
            setError("email", "أدخل بريدًا إلكترونيًا صحيحًا (مثال: name@example.com).");
            isValid = false;
        } else {
            setError("email", "");
        }
        if (!phoneRegex.test(phone)) {
            setError("phone", "أدخل رقم هاتف مصري صحيح مكون من 11 رقمًا يبدأ بـ 01.");
            isValid = false;
        } else {
            setError("phone", "");
        }
        if (address.length < 15) {
            setError("address", "يرجى كتابة العنوان بالتفصيل (15 حرفًا على الأقل).");
            isValid = false;
        } else {
            setError("address", "");
        }
        if (!payment) {
            setError("paymentMethod", "يرجى تحديد طريقة الدفع المناسبة.");
            isValid = false;
        } else {
            setError("paymentMethod", "");
        }
        if (!isValid) return;
        const cart = window.VoltCart.getCart();
        if (cart.length === 0) {
            successBox.style.backgroundColor = "#fee2e2";
            successBox.style.borderColor = "#ef4444";
            successBox.style.color = "#991b1b";
            successBox.textContent = "السلة فارغة! يرجى إضافة منتجات أولًا قبل إتمام الطلب.";
            successBox.style.display = "block";
            return;
        }
        const order = {
            orderId: "VM-" + Math.floor(100000 + Math.random() * 900000),
            customer: { fullName, email, phone, address, payment },
            items: cart,
            date: new Date().toISOString()
        };
        const orders = JSON.parse(localStorage.getItem("volt_orders") || "[]");
        orders.push(order);
        localStorage.setItem("volt_orders", JSON.stringify(orders));
        window.VoltCart.saveCart([]);
        form.reset();
        successBox.style.backgroundColor = "color-mix(in srgb, var(--status-ok) 15%, transparent)";
        successBox.style.borderColor = "var(--status-ok)";
        successBox.style.color = "var(--text-heading)";
        successBox.innerHTML = `
            <strong>تم استلام طلبك بنجاح!</strong><br>
            رقم الطلب: ${order.orderId}<br>
            سيتم التواصل معك لتأكيد الشحن.
        `;
        successBox.style.display = "block";
    });
});