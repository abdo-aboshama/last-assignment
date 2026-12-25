document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("cartContent");
    const summary = document.getElementById("cartSummary");
    const totalEl = document.getElementById("totalAmount");
    const clearBtn = document.getElementById("clearCartBtn");
    const renderCart = () => {
        const cart = window.VoltCart.getCart();
        if (cart.length === 0) {
            container.innerHTML = `
                <div class="card" style="text-align: center; padding: 3rem 1rem;">
                    <p style="font-size: 1.2rem; color: var(--text-muted);">السلة فارغة حاليًا.</p>
                    <a href="catalog.html" class="btn btn-primary" style="margin-top: 0.5rem;">تصفح المنتجات الآن</a>
                </div>
            `;
            summary.style.display = "none";
            return;
        }
        summary.style.display = "block";
        let total = 0;
        container.innerHTML = cart
            .map((item) => {
                const subtotal = item.price * item.quantity;
                total += subtotal;
                return `
                    <div class="card" style="flex-direction: row; align-items: center; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap;">
                        <img src="${item.img}" alt="${item.name}" style="width: 72px; height: 72px; object-fit: cover; border-radius: var(--radius-sm);" />
                        <div style="flex: 1; min-width: 180px;">
                            <h3 style="font-size: 1.05rem; margin: 0;">${item.name}</h3>
                            <p style="color: var(--text-muted); font-size: 0.88rem; margin: 0.2rem 0 0;">${item.price} ج.م × ${item.quantity}</p>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <button class="btn btn-secondary" style="padding: 0.3rem 0.65rem;" data-qty-id="${item.id}" data-delta="-1">-</button>
                            <span style="font-weight: 600; width: 24px; text-align: center;">${item.quantity}</span>
                            <button class="btn btn-secondary" style="padding: 0.3rem 0.65rem;" data-qty-id="${item.id}" data-delta="1">+</button>
                        </div>
                        <span class="price" style="min-width: 85px; text-align: left;">${subtotal} ج.م</span>
                        <button class="btn btn-secondary" style="padding: 0.4rem 0.7rem; color: #dc2626;" data-remove-id="${item.id}">✕</button>
                    </div>
                `;
            })
        .join("");
        totalEl.textContent = `${total} ج.م`;
        container.querySelectorAll("[data-qty-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.qtyId;
                const delta = Number(btn.dataset.delta);
                const updated = window.VoltCart.getCart()
                .map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + delta } : item
                )
                .filter((item) => item.quantity > 0);
                window.VoltCart.saveCart(updated);
                renderCart();
            });
        });
        container.querySelectorAll("[data-remove-id]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const id = btn.dataset.removeId;
                const updated = window.VoltCart.getCart().filter((item) => item.id !== id);
                window.VoltCart.saveCart(updated);
                renderCart();
            });
        });
    };
    clearBtn.addEventListener("click", () => {
        window.VoltCart.saveCart([]);
        renderCart();
    });
    renderCart();
});