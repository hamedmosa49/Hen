document.addEventListener("DOMContentLoaded", () => {

    const summaryItems = document.getElementById("summaryItems");
    const summaryCount = document.getElementById("summaryCount");
    const summaryTotal = document.getElementById("summaryTotal");

    const paymentForm = document.getElementById("paymentForm");
    const successModal = document.getElementById("successModal");


    // =========================
    // GET ORDER
    // =========================

    let cart =
        JSON.parse(localStorage.getItem("goldenMealOrder")) ||
        JSON.parse(localStorage.getItem("goldenMealCart")) ||
        [];


    // =========================
    // RENDER ORDER
    // =========================

    function renderOrder() {

        summaryItems.innerHTML = "";

        let total = 0;
        let count = 0;


        if (!Array.isArray(cart) || cart.length === 0) {

            summaryItems.innerHTML = `
                <div class="summary-empty">
                    <p>السلة فارغة 🛒</p>

                    <a href="products.html">
                        العودة للمنتجات
                    </a>
                </div>
            `;

            summaryCount.textContent = "0";
            summaryTotal.textContent = "0.00 JD";

            return;
        }


        // =========================
        // PRODUCTS
        // =========================

        cart.forEach(item => {

            const price = Number(item.price) || 0;
            const quantity = Number(item.quantity) || 1;

            const itemTotal = price * quantity;

            total += itemTotal;
            count += quantity;


            // =========================
            // PRODUCT WITHOUT IMAGE
            // =========================

            const itemElement = document.createElement("div");

            itemElement.className = "summary-item no-image";


            itemElement.innerHTML = `

                <div class="summary-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <span>
                        الكمية: ${quantity}
                    </span>

                    <span>
                        ${price.toFixed(2)} JD × ${quantity}
                    </span>

                </div>


                <strong class="summary-item-price">
                    ${itemTotal.toFixed(2)} JD
                </strong>

            `;


            summaryItems.appendChild(itemElement);

        });


        // =========================
        // TOTAL
        // =========================

        summaryCount.textContent = count;

        summaryTotal.textContent =
            `${total.toFixed(2)} JD`;

    }


    // =========================
    // CONFIRM ORDER
    // =========================

    paymentForm.addEventListener("submit", event => {

        event.preventDefault();


        if (!Array.isArray(cart) || cart.length === 0) {

            alert(
                "السلة فارغة، اختر المنتجات أولًا."
            );

            window.location.href =
                "products.html";

            return;
        }


        // =========================
        // CUSTOMER DATA
        // =========================

        const customerName =
            document
                .getElementById("customerName")
                .value
                .trim();

        const phone =
            document
                .getElementById("phone")
                .value
                .trim();

        const city =
            document
                .getElementById("city")
                .value
                .trim();

        const address =
            document
                .getElementById("address")
                .value
                .trim();

        const notes =
            document
                .getElementById("notes")
                .value
                .trim();

        const paymentMethod =
            document.querySelector(
                'input[name="payment"]:checked'
            )?.value;


        // =========================
        // VALIDATION
        // =========================

        if (
            !customerName ||
            !phone ||
            !city ||
            !address ||
            !paymentMethod
        ) {

            alert(
                "من فضلك أكمل جميع البيانات المطلوبة."
            );

            return;
        }


        // =========================
        // TOTAL
        // =========================

        const total = cart.reduce(
            (sum, item) => {

                return sum +
                    Number(item.price) *
                    Number(item.quantity);

            },
            0
        );


        // =========================
        // FINAL ORDER
        // =========================

        const order = {

            id: "GM-" + Date.now(),

            customer: {
                name: customerName,
                phone: phone,
                city: city,
                address: address,
                notes: notes
            },

            payment: paymentMethod,

            items: cart.map(item => ({

                name: item.name,
                price: Number(item.price),
                quantity: Number(item.quantity)

            })),

            total: Number(total.toFixed(2)),

            date: new Date().toISOString()

        };


        // =========================
        // SAVE ORDER
        // =========================

        localStorage.setItem(
            "goldenMealFinalOrder",
            JSON.stringify(order)
        );


        // =========================
        // SUCCESS
        // =========================

        if (successModal) {

            successModal.classList.add("active");

        }

        document.body.style.overflow = "hidden";


        // =========================
        // CLEAR CART
        // =========================

        localStorage.removeItem(
            "goldenMealCart"
        );

        localStorage.removeItem(
            "goldenMealOrder"
        );

    });


    // =========================
    // START
    // =========================

    renderOrder();

});