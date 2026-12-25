document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const nav = document.querySelector("[data-nav]");
    if (menuToggle && nav) {
        menuToggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("is-open");
            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.textContent = isOpen ? "✕" : "☰";
        });
    }
    const themeBtn = document.querySelector("[data-theme-toggle]");
    const root = document.documentElement;
    const savedTheme = localStorage.getItem("volt_theme");
    if (savedTheme) {
        root.setAttribute("data-theme", savedTheme);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        root.setAttribute("data-theme", "dark");
    }
    const updateThemeIcon = () => {
        if (!themeBtn) return;
        const isDark = root.getAttribute("data-theme") === "dark";
        themeBtn.textContent = isDark ? "☀️" : "🌙";
    };
    updateThemeIcon();
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const current = root.getAttribute("data-theme");
            const next = current === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            localStorage.setItem("volt_theme", next);
            updateThemeIcon();
        });
    }
    window.VoltCart = {
        KEY: "volt_cart_items",
        getCart() {
            try {
                return JSON.parse(localStorage.getItem(this.KEY)) || [];
            } catch {
            return [];
            }
        },
        saveCart(cart) {
            localStorage.setItem(this.KEY, JSON.stringify(cart));
            this.updateBadges();
        },
        add(item) {
            const cart = this.getCart();
            const existing = cart.find((i) => i.id === item.id);
            if (existing) {
                existing.quantity += item.quantity || 1;
            } else {
                cart.push({ ...item, quantity: item.quantity || 1 });
            }
            this.saveCart(cart);
        },
        updateBadges() {
            const totalCount = this.getCart().reduce((sum, item) => sum + item.quantity, 0);
            document.querySelectorAll("[data-cart-count]").forEach((el) => {
                el.textContent = totalCount;
            });
        },
    };
    window.VoltCart.updateBadges();
});