document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       ELEMENTS
    ========================= */

    const cartButton = document.getElementById("cartButton");
    const cartSidebar = document.getElementById("cartSidebar");
    const closeCart = document.getElementById("closeCart");
    const cartOverlay = document.getElementById("cartOverlay");

    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");
    const completeOrder = document.getElementById("completeOrder");

    const addButtons = document.querySelectorAll(".add-cart");

    const menuBtn = document.querySelector(".menu-btn");
    const navLinks = document.querySelector(".nav-links");


    /* =========================
       CART DATA
    ========================= */

    let cart = JSON.parse(localStorage.getItem("goldenMealCart")) || [];


    /* =========================
       SAVE CART
    ========================= */

    function saveCart() {

        localStorage.setItem(
            "goldenMealCart",
            JSON.stringify(cart)
        );

    }


    /* =========================
       OPEN CART
    ========================= */

    function openCart() {

        cartSidebar.classList.add("active");
        cartOverlay.classList.add("active");

        document.body.style.overflow = "hidden";

    }


    /* =========================
       CLOSE CART
    ========================= */

    function closeCartSidebar() {

        cartSidebar.classList.remove("active");
        cartOverlay.classList.remove("active");

        document.body.style.overflow = "";

    }


    /* =========================
       ADD PRODUCT
    ========================= */

    addButtons.forEach(button => {

        button.addEventListener("click", () => {

            const name = button.dataset.name;
            const price = Number(button.dataset.price);
            const image = button.dataset.image;

            const existingProduct = cart.find(
                item => item.name === name
            );


            if (existingProduct) {

                existingProduct.quantity += 1;

            } else {

                cart.push({
                    name: name,
                    price: price,
                    image: image,
                    quantity: 1
                });

            }


            saveCart();
            renderCart();
            openCart();


            /* Button feedback */

            const originalText = button.innerHTML;

            button.innerHTML = "✓ تمت الإضافة";
            button.classList.add("added");

            setTimeout(() => {

                button.innerHTML = originalText;
                button.classList.remove("added");

            }, 1000);

        });

    });


    /* =========================
       RENDER CART
    ========================= */

    function renderCart() {

        cartItems.innerHTML = "";


        /* Empty cart */

        if (cart.length === 0) {

            cartItems.innerHTML = `
                <div class="empty-cart">
                    السلة فارغة 🛒
                </div>
            `;

            cartCount.textContent = "0";
            cartTotal.textContent = "0.00 JD";

            completeOrder.disabled = true;

            return;
        }


        completeOrder.disabled = false;


        let total = 0;
        let itemsCount = 0;


        cart.forEach((item, index) => {

            total += item.price * item.quantity;
            itemsCount += item.quantity;


            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";


            cartItem.innerHTML = `

                <div class="cart-item-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >

                </div>


                <div class="cart-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        ${(item.price * item.quantity).toFixed(2)} JD
                    </p>


                    <div class="quantity-controls">

                        <button
                            class="increase"
                            data-index="${index}"
                        >
                            +
                        </button>

                        <span>
                            ${item.quantity}
                        </span>

                        <button
                            class="decrease"
                            data-index="${index}"
                        >
                            −
                        </button>

                    </div>

                </div>


                <button
                    class="remove-item"
                    data-index="${index}"
                    aria-label="حذف المنتج"
                >
                    🗑
                </button>

            `;


            cartItems.appendChild(cartItem);

        });


        cartCount.textContent = itemsCount;
        cartTotal.textContent = `${total.toFixed(2)} JD`;


        /* =========================
           INCREASE
        ========================= */

        document
            .querySelectorAll(".increase")
            .forEach(button => {

                button.addEventListener("click", () => {

                    const index = Number(
                        button.dataset.index
                    );

                    cart[index].quantity += 1;

                    saveCart();
                    renderCart();

                });

            });


        /* =========================
           DECREASE
        ========================= */

        document
            .querySelectorAll(".decrease")
            .forEach(button => {

                button.addEventListener("click", () => {

                    const index = Number(
                        button.dataset.index
                    );


                    if (cart[index].quantity > 1) {

                        cart[index].quantity -= 1;

                    } else {

                        cart.splice(index, 1);

                    }


                    saveCart();
                    renderCart();

                });

            });


        /* =========================
           REMOVE
        ========================= */

        document
            .querySelectorAll(".remove-item")
            .forEach(button => {

                button.addEventListener("click", () => {

                    const index = Number(
                        button.dataset.index
                    );

                    cart.splice(index, 1);

                    saveCart();
                    renderCart();

                });

            });

    }


    /* =========================
       CART BUTTON
    ========================= */

    if (cartButton) {

        cartButton.addEventListener(
            "click",
            openCart
        );

    }


    /* =========================
       CLOSE CART
    ========================= */

    if (closeCart) {

        closeCart.addEventListener(
            "click",
            closeCartSidebar
        );

    }


    if (cartOverlay) {

        cartOverlay.addEventListener(
            "click",
            closeCartSidebar
        );

    }


    /* =========================
       COMPLETE ORDER
    ========================= */

    if (completeOrder) {

        completeOrder.addEventListener(
            "click",
            () => {

                if (cart.length === 0) {
                    return;
                }


                /*
                    حفظ نسخة من الطلب
                    لاستخدامها في صفحة الدفع
                */

                localStorage.setItem(
                    "goldenMealOrder",
                    JSON.stringify(cart)
                );


                window.location.href =
                    "payment.html";

            }
        );

    }


    /* =========================
       MOBILE MENU
    ========================= */

    if (menuBtn && navLinks) {

        menuBtn.addEventListener(
            "click",
            () => {

                navLinks.classList.toggle(
                    "active"
                );

                menuBtn.classList.toggle(
                    "active"
                );

            }
        );


        navLinks
            .querySelectorAll("a")
            .forEach(link => {

                link.addEventListener(
                    "click",
                    () => {

                        navLinks.classList.remove(
                            "active"
                        );

                        menuBtn.classList.remove(
                            "active"
                        );

                    }
                );

            });

    }


    /* =========================
       INITIAL CART
    ========================= */

    renderCart();

});