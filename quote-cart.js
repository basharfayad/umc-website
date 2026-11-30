/* =====================================
   UMC - QUOTE CART SYSTEM
===================================== */

const QUOTE_STORAGE_KEY = "umc_quote_cart";

let quoteCart = loadQuoteCart();


// LOAD SAVED CART

function loadQuoteCart() {

    try {

        const savedCart = JSON.parse(
            localStorage.getItem(QUOTE_STORAGE_KEY)
        );

        if (!Array.isArray(savedCart)) {
            return [];
        }

        const validCart = [];

        savedCart.forEach(item => {

            if (!item || typeof item !== "object") return;

            const id = Number(item.id);
            const quantity = Number(item.quantity);

            const product = products.find(
                p => p.id === id
            );

            if (!product) return;

            if (
                !Number.isSafeInteger(quantity) ||
                quantity < 1
            ) {
                return;
            }

            const existing = validCart.find(
                p => p.id === id
            );

            if (existing) {

                const total = existing.quantity + quantity;

                if (Number.isSafeInteger(total)) {
                    existing.quantity = total;
                }

            } else {

                validCart.push({
                    id: id,
                    quantity: quantity
                });

            }

        });

        return validCart;

    } catch (error) {

        console.warn("UMC: Unable to load saved quote cart.");

        return [];

    }

}

// SAVE CART

function saveQuoteCart() {

    try {
        localStorage.setItem(
            QUOTE_STORAGE_KEY,
            JSON.stringify(quoteCart)
        );
    } catch (error) {
        console.warn("Quote cart could not be saved.");
    }

    window.dispatchEvent(
        new CustomEvent("quoteCartUpdated")
    );
}


// ADD PRODUCT

function addToQuote(productId, quantity = 1) {

    const product = products.find(
        item => item.id === Number(productId)
    );

    const amount = Number(quantity);

    if (!product) return;

    if (!Number.isSafeInteger(amount) || amount < 1) return;

    const existingProduct = quoteCart.find(
        item => item.id === product.id
    );

    if (existingProduct) {

        const newTotal = existingProduct.quantity + amount;

if (!Number.isSafeInteger(newTotal)) {
    return;
}

existingProduct.quantity = newTotal;

    } else {

        quoteCart.push({
            id: product.id,
            quantity: amount
        });

    }

    saveQuoteCart();
}
// REMOVE PRODUCT

function removeFromQuote(productId) {

    quoteCart = quoteCart.filter(
        item => item.id !== Number(productId)
    );

    saveQuoteCart();
}


// UPDATE QUANTITY

function updateQuoteQuantity(productId, quantity) {

    const item = quoteCart.find(
        item => item.id === Number(productId)
    );

    if (!item) return;

    const newQuantity = Number(quantity);

    if (!Number.isSafeInteger(newQuantity)) return;

    if (newQuantity <= 0) {
        removeFromQuote(productId);
        return;
    }

    item.quantity = newQuantity;

    saveQuoteCart();
}


// TOTAL CARTONS

function getQuoteTotal() {

    return quoteCart.reduce(
        (total, item) => total + item.quantity,
        0
    );
}


// CLEAR CART

function clearQuoteCart() {

    quoteCart = [];

    saveQuoteCart();
}


// ADD TO QUOTE BUTTON EVENTS

document.addEventListener("click", event => {

    const button = event.target.closest(
        ".add-to-quote-btn"
    );

    if (!button) return;

    addToQuote(button.dataset.productId);

    console.log("UMC Quote Cart:", quoteCart);

});
/* =====================================
   UMC - NAVBAR QUOTE CART COUNTER
===================================== */

function updateQuoteCartCounter() {

    const counter = document.getElementById("nav-quote-count");

    if (!counter) return;

    const total = quoteCart.length;

    counter.textContent = total;

    counter.classList.toggle(
        "has-items",
        total > 0
    );

}

// UPDATE COUNTER WHEN CART CHANGES

window.addEventListener(
    "quoteCartUpdated",
    updateQuoteCartCounter
);

// SYNC BETWEEN BROWSER TABS

window.addEventListener("storage", event => {

    if (event.key === QUOTE_STORAGE_KEY) {

        quoteCart = loadQuoteCart();

        window.dispatchEvent(
            new CustomEvent("quoteCartUpdated")
        );

    }

});

// INITIAL COUNTER

updateQuoteCartCounter();
/* =====================================
   UMC - QUOTE CART DRAWER SYSTEM
===================================== */

function initializeQuoteDrawer() {

    const openButton = document.getElementById("nav-quote-cart");
    const drawer = document.getElementById("quote-cart-drawer");
    const overlay = document.getElementById("quote-cart-overlay");
    const closeButton = document.getElementById("quote-cart-close");
    const continueButton = document.getElementById("quote-cart-continue");

    const itemsContainer = document.getElementById("quote-cart-items");
    const productCount = document.getElementById("quote-cart-product-count");
    const totalCartons = document.getElementById("quote-cart-total");
    const submitButton = document.getElementById("quote-cart-submit");

    if (!openButton || !drawer || !overlay || !closeButton ||
        !continueButton || !itemsContainer || !productCount ||
        !totalCartons || !submitButton) return;

    let closeTimer;
    let previousOverflow = "";


    // LANGUAGE

    function cartIsArabic() {

        return document.documentElement.lang === "ar";

    }


    // RENDER CART PRODUCTS

    function renderQuoteCart() {

        const arabic = cartIsArabic();

        itemsContainer.innerHTML = "";

        if (quoteCart.length === 0) {

            itemsContainer.innerHTML = `
                <div class="quote-cart-empty">

                    <h3>
                        ${arabic
                            ? "قائمة طلباتك فارغة"
                            : "Your quote is empty"}
                    </h3>

                    <p>
                        ${arabic
                            ? "أضف المنتجات التي تحتاجها لطلب عرض سعر."
                            : "Add the products you need to start your quotation request."}
                    </p>

                </div>
            `;

        } else {

            quoteCart.forEach(item => {

                const product = products.find(
                    p => p.id === item.id
                );

                if (!product) return;

                const name = arabic
                    ? product.arabicName
                    : product.name;

                const card = document.createElement("div");

                card.className = "quote-cart-item";

                card.innerHTML = `

                    <img
                        src="${product.image}"
                        alt="${name}"
                        class="quote-cart-item-image"
                    >

                    <div class="quote-cart-item-info">

                        <h3>
                            ${name} ${product.weight}
                        </h3>

                        <p>
                            ${product.units}
                            ${arabic
                                ? "وحدة في الكرتون"
                                : "units per carton"}
                        </p>

                        <div class="quote-cart-quantity">

                            <button
                                type="button"
                                data-action="decrease"
                                data-id="${product.id}"
                                aria-label="${arabic ? "تقليل الكمية" : "Decrease quantity"}"
                                ${item.quantity <= 1 ? "disabled" : ""}
                            >
                                −
                            </button>

                            <strong>
                                ${item.quantity}
                            </strong>

                            <button
                                type="button"
                                data-action="increase"
                                data-id="${product.id}"
                                aria-label="${arabic ? "زيادة الكمية" : "Increase quantity"}"
                            >
                                +
                            </button>

                            <span>
                                ${arabic ? "كرتون" : "Cartons"}
                            </span>

                        </div>

                    </div>

                    <button
                        type="button"
                        class="quote-cart-remove"
                        data-action="remove"
                        data-id="${product.id}"
                        aria-label="${arabic ? "حذف المنتج" : "Remove product"}"
                    >
                        <svg
                            width="19"
                            height="19"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.6"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M3 6h18"/>
                            <path d="M8 6V4h8v2"/>
                            <path d="M19 6l-1 15H6L5 6"/>
                            <path d="M10 10v7"/>
                            <path d="M14 10v7"/>
                        </svg>
                    </button>

                `;

                itemsContainer.appendChild(card);

            });

        }

        productCount.textContent = quoteCart.length;

        totalCartons.textContent = getQuoteTotal().toLocaleString();

        submitButton.disabled = quoteCart.length === 0;

    }


    // OPEN DRAWER

    function openQuoteDrawer() {

        clearTimeout(closeTimer);

        if (drawer.hidden) {
            previousOverflow = document.body.style.overflow;
        }

        renderQuoteCart();

        drawer.hidden = false;

        // Allow the opening animation to start
        void drawer.offsetWidth;

        drawer.classList.add("active");
        overlay.classList.add("active");

        overlay.setAttribute("aria-hidden", "false");
        openButton.setAttribute("aria-expanded", "true");

        document.body.style.overflow = "hidden";

        closeButton.focus();

    }


    // CLOSE DRAWER

    function closeQuoteDrawer() {

        if (!drawer.classList.contains("active")) return;

        drawer.classList.remove("active");
        overlay.classList.remove("active");

        overlay.setAttribute("aria-hidden", "true");
        openButton.setAttribute("aria-expanded", "false");

        document.body.style.overflow = previousOverflow;

        openButton.focus();

        clearTimeout(closeTimer);

        closeTimer = setTimeout(() => {

            drawer.hidden = true;

        }, 400);

    }


    // OPEN AND CLOSE EVENTS

  openButton.addEventListener("click", openQuoteDrawer);

document.addEventListener("click", function (event) {

    const viewCartButton = event.target.closest("#detail-view-cart");

    if (!viewCartButton) return;

    event.preventDefault();

    openQuoteDrawer();

});

    closeButton.addEventListener("click", closeQuoteDrawer);

    overlay.addEventListener("click", closeQuoteDrawer);

    continueButton.addEventListener("click", closeQuoteDrawer);


    // KEYBOARD SUPPORT

    document.addEventListener("keydown", event => {

        if (!drawer.classList.contains("active")) return;

        if (event.key === "Escape") {

            closeQuoteDrawer();

        }

        if (event.key === "Tab") {

            const focusable = Array.from(
    drawer.querySelectorAll(
        "button:not(:disabled), a[href], input:not(:disabled), textarea:not(:disabled), select:not(:disabled)"
    )
).filter(element =>
    element.getClientRects().length > 0 &&
    element.tabIndex >= 0
);

if (focusable.length === 0) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {

                event.preventDefault();
                last.focus();

            } else if (!event.shiftKey && document.activeElement === last) {

                event.preventDefault();
                first.focus();

            }

        }

    });


    // QUANTITY AND REMOVE BUTTONS

    itemsContainer.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const id = Number(button.dataset.id);
        const action = button.dataset.action;

        const item = quoteCart.find(p => p.id === id);

        if (!item) return;

        if (action === "increase") {

            updateQuoteQuantity(id, item.quantity + 1);

        }

        if (action === "decrease" && item.quantity > 1) {

            updateQuoteQuantity(id, item.quantity - 1);

        }

        if (action === "remove") {

            removeFromQuote(id);

        }

        const nextButton = itemsContainer.querySelector(
            `[data-action="${action}"][data-id="${id}"]:not(:disabled)`
        );

        (nextButton || closeButton).focus();

    });


    // LIVE CART UPDATES

    window.addEventListener(
        "quoteCartUpdated",
        renderQuoteCart
    );

    window.addEventListener(
        "languageChanged",
        renderQuoteCart
    );


    // INITIAL RENDER

    renderQuoteCart();

}

initializeQuoteDrawer();
/* =====================================
   UMC - MULTI PRODUCT QUOTE CHECKOUT
===================================== */

function initializeQuoteCheckout() {

    const drawer = document.getElementById("quote-cart-drawer");
    const checkout = document.getElementById("quote-checkout");
    const cartItems = document.getElementById("quote-cart-items");
    const cartSummary = document.querySelector(".quote-cart-summary");

    const requestButton = document.getElementById("quote-cart-submit");
    const backButton = document.getElementById("quote-checkout-back");

    const orderProducts = document.getElementById("quote-checkout-products");
    const orderTotal = document.getElementById("quote-checkout-total");

    if (!drawer || !checkout || !cartItems || !cartSummary ||
        !requestButton || !backButton || !orderProducts || !orderTotal) return;


    // RENDER ORDER SUMMARY

    function renderOrderSummary() {

        const arabic = document.documentElement.lang === "ar";

        orderProducts.innerHTML = "";

        quoteCart.forEach(item => {

            const product = products.find(
                p => p.id === item.id
            );

            if (!product) return;

            const name = arabic
                ? product.arabicName
                : product.name;

            const row = document.createElement("div");

            row.className = "quote-checkout-product";

            row.innerHTML = `
                <span>
                    ${name} ${product.weight}
                </span>

                <strong>
                    ${item.quantity.toLocaleString()}
                    ${arabic ? "كرتون" : "Cartons"}
                </strong>
            `;

            orderProducts.appendChild(row);

        });

        orderTotal.textContent =
            getQuoteTotal().toLocaleString();

    }


    // OPEN CHECKOUT

    function openCheckout() {

        if (quoteCart.length === 0) return;

        renderOrderSummary();

        cartItems.hidden = true;
        cartSummary.hidden = true;

        checkout.hidden = false;
        checkout.scrollTop = 0;

        backButton.focus();

    }


    // RETURN TO CART

    function closeCheckout() {

        checkout.hidden = true;

        cartItems.hidden = false;
        cartSummary.hidden = false;

    }


    // BUTTON EVENTS

    requestButton.addEventListener("click", openCheckout);

    backButton.addEventListener("click", () => {

        closeCheckout();
        requestButton.focus();

    });


    // RESET WHEN DRAWER CLOSES

    const drawerObserver = new MutationObserver(() => {

        if (drawer.hidden) {

            closeCheckout();

        }

    });

    drawerObserver.observe(drawer, {
        attributes: true,
        attributeFilter: ["hidden"]
    });


    // LIVE UPDATES

    window.addEventListener(
        "quoteCartUpdated",
        renderOrderSummary
    );

    window.addEventListener(
        "languageChanged",
        renderOrderSummary
    );

}

initializeQuoteCheckout();
/* =====================================
   UMC - MULTI PRODUCT EMAILJS SUBMISSION
===================================== */

function initializeQuoteSubmission() {

    const form = document.getElementById("quote-checkout-form");
    const sendButton = document.getElementById("quote-checkout-send");
    const feedback = document.getElementById("quote-checkout-feedback");

    if (!form || !sendButton || !feedback) return;

    let isSending = false;

    form.addEventListener("submit", async function (event) {

        event.preventDefault();

        if (isSending || quoteCart.length === 0) return;

        const arabic = document.documentElement.lang === "ar";

        const name = document.getElementById("checkout-name").value.trim();
        const email = document.getElementById("checkout-email").value.trim();
        const company = document.getElementById("checkout-company").value.trim();
        const phone = document.getElementById("checkout-phone").value.trim();
        const message = document.getElementById("checkout-message").value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[\d\s().-]+$/;
const phoneDigits = phone.replace(/\D/g, "");

function showValidationError(message) {
    feedback.className = "quote-checkout-feedback error";
    feedback.textContent = message;
    feedback.hidden = false;
}

if (name.length < 2 || name.length > 100) {
    showValidationError(
        arabic
            ? "يرجى إدخال اسم صحيح."
            : "Please enter a valid name."
    );
    return;
}

if (!emailPattern.test(email) || email.length > 254) {
    showValidationError(
        arabic
            ? "يرجى إدخال بريد إلكتروني صحيح."
            : "Please enter a valid email address."
    );
    return;
}

if (
    !phonePattern.test(phone) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
) {
    showValidationError(
        arabic
            ? "يرجى إدخال رقم هاتف صحيح."
            : "Please enter a valid phone number."
    );
    return;
}

if (company.length > 150 || message.length > 2000) {
    showValidationError(
        arabic
            ? "يرجى اختصار اسم الشركة أو التفاصيل الإضافية."
            : "Please shorten the company name or additional details."
    );
    return;
}


        // PREPARE SELECTED PRODUCTS

        const selectedProducts = quoteCart.map(item => {

            const product = products.find(p => p.id === item.id);

            if (!product) return null;

            return {
                name: product.name,
                weight: product.weight,
                cartons: item.quantity,
                unitsPerCarton: product.units,
                totalUnits: item.quantity * product.units
            };

        }).filter(Boolean);

        if (selectedProducts.length === 0) return;


        // CALCULATE TOTALS

        const totalCartons = selectedProducts.reduce(
            (total, item) => total + item.cartons, 0
        );

        const totalUnits = selectedProducts.reduce(
            (total, item) => total + item.totalUnits, 0
        );


        // FORMAT PRODUCT LIST

        const productList = selectedProducts.map((item, index) => {

            return `${index + 1}. ${item.name} - ${item.weight}
Cartons: ${item.cartons}
Units per carton: ${item.unitsPerCarton}
Total units: ${item.totalUnits}`;

        }).join("\n\n");


        // EMAIL TEMPLATE PARAMETERS
const captchaToken =
    typeof grecaptcha !== "undefined"
        ? grecaptcha.getResponse()
        : "";

if (!captchaToken) {
    feedback.className = "quote-checkout-feedback error";

    feedback.textContent = arabic
        ? "يرجى إكمال التحقق من أنك لست برنامج روبوت."
        : "Please complete the reCAPTCHA verification.";

    feedback.hidden = false;
    return;
}
        const templateParams = {

    "g-recaptcha-response": captchaToken,

    name: name,

    email: email,

    company: company || "Not provided",

    phone: phone,

    product: productList,

    quantity: `${totalCartons} Cartons / ${totalUnits} Units`,

    message: message || "No additional details.",

    time: new Date().toLocaleString()

};


        // SENDING STATE

        isSending = true;

        sendButton.disabled = true;

        const originalButtonContent = sendButton.innerHTML;

        sendButton.textContent = arabic
            ? "جاري إرسال الطلب..."
            : "Sending Request...";

        feedback.hidden = true;


        // SEND EMAIL

        try {

            await emailjs.send(

                "service_4z3z79w",

                "template_6qaf0ii",

                templateParams,

                {
                    publicKey: "6oFv3ntXMlPhvXfG3"
                }

            );


            // SUCCESS

            feedback.className =
                "quote-checkout-feedback success";

            feedback.textContent = arabic

                ? "تم إرسال طلب عرض السعر بنجاح! سيتواصل معك فريقنا قريبًا."

                : "Your quotation request has been sent successfully! Our team will contact you shortly.";

            feedback.hidden = false;

            form.reset();

            clearQuoteCart();

            feedback.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });


        } catch (error) {


            // ERROR

            console.error("UMC EmailJS Error:", error);

            feedback.className =
                "quote-checkout-feedback error";

            feedback.textContent = arabic

                ? "تعذر إرسال الطلب. يرجى المحاولة مرة أخرى."

                : "Unable to send your request. Please try again.";

            feedback.hidden = false;


        } finally {
if (typeof grecaptcha !== "undefined") {
    grecaptcha.reset();
}
            isSending = false;

            sendButton.disabled = quoteCart.length === 0;

            sendButton.innerHTML = originalButtonContent;

        }

    });

    window.addEventListener("quoteCartUpdated", () => {

        sendButton.disabled =
            isSending || quoteCart.length === 0;

    });

}

initializeQuoteSubmission();