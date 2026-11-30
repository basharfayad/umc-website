
const products = [
    {
        id: 1,
        name: "Soft Cotton Balls",
        arabicName: "كرات قطن ناعمة",
        weight: "250g",
        category: "balls",
        categoryName: "Cotton Balls",
        arabicCategory: "كرات القطن",
        units: 16,
        image: "productts/ae7fe412-9500-4040-8fe5-031886715119.jpg",
        description: "Soft cotton balls designed for versatile medical, healthcare and personal care applications.",
        arabicDescription: "كرات قطن ناعمة مصممة للاستخدامات الطبية وتطبيقات الرعاية الصحية والعناية الشخصية المتنوعة."
    },
    {
        id: 2,
        name: "Medical Cotton Roll",
        arabicName: "لفافة قطن طبي",
        weight: "500g",
        category: "rolls",
        categoryName: "Cotton Rolls",
        arabicCategory: "لفائف القطن",
        units: 10,
        image: "productts/198a0023-03ce-4b47-bbdd-458158aeecfb.jpg",
        description: "Medical cotton roll designed for healthcare and professional medical applications.",
        arabicDescription: "لفافة قطن طبي مصممة للاستخدامات الطبية والمهنية في مجال الرعاية الصحية."
    },
    {
        id: 3,
        name: "Soft Cotton Balls",
        arabicName: "كرات قطن ناعمة",
        weight: "2.5g",
        category: "balls",
        categoryName: "Cotton Balls",
        arabicCategory: "كرات القطن",
        units: 1200,
        image: "productts/0f8e0248-c075-4f1c-b48c-72cf2982c699.jpg",
        description: "Soft cotton balls suitable for medical, clinical and healthcare applications.",
        arabicDescription: "كرات قطن ناعمة مناسبة للاستخدامات الطبية والسريرية وتطبيقات الرعاية الصحية."
    },
    {
        id: 4,
        name: "Soft Cotton Balls",
        arabicName: "كرات قطن ناعمة",
        weight: "100g",
        category: "balls",
        categoryName: "Cotton Balls",
        arabicCategory: "كرات القطن",
        units: 40,
        image: "productts/faf37b6f-15b3-4011-8438-0d4063a694c4.jpg",
        description: "Quality cotton balls designed for convenient healthcare and medical use.",
        arabicDescription: "كرات قطن عالية الجودة مصممة لتوفير سهولة الاستخدام في المجالات الطبية والصحية."
    },
    {
        id: 5,
        name: "Compressed Medical Cotton",
        arabicName: "قطن طبي مضغوط",
        weight: "50g",
        category: "compressed",
        categoryName: "Compressed Cotton",
        arabicCategory: "القطن المضغوط",
        units: 80,
        image: "productts/2d09eb9d-4566-4b09-8ee0-e3a6ff288a92.jpg",
        description: "Compressed medical cotton in practical packaging for professional healthcare applications.",
        arabicDescription: "قطن طبي مضغوط في عبوة عملية، مناسب للاستخدامات المهنية في مجال الرعاية الصحية."
    },
    {
        id: 6,
        name: "Compressed Medical Cotton",
        arabicName: "قطن طبي مضغوط",
        weight: "100g",
        category: "compressed",
        categoryName: "Compressed Cotton",
        arabicCategory: "القطن المضغوط",
        units: 40,
        image: "productts/866389b3-4def-4c2e-8782-c7bbd9dc9d9c.jpg",
        description: "Compressed cotton designed for convenient handling and healthcare applications.",
        arabicDescription: "قطن مضغوط مصمم لسهولة الاستخدام والتعامل، ومناسب لتطبيقات الرعاية الصحية."
    },
    {
        id: 7,
        name: "Compressed Medical Cotton",
        arabicName: "قطن طبي مضغوط",
        weight: "200g",
        category: "compressed",
        categoryName: "Compressed Cotton",
        arabicCategory: "القطن المضغوط",
        units: 20,
        image: "productts/f173da2e-f8d6-4d97-94a8-9681bf6a5afb.jpg",
        description: "Compressed medical cotton supplied in a practical 200g format.",
        arabicDescription: "قطن طبي مضغوط متوفر بعبوة عملية بوزن 200 غرام."
    }
];

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

const product = products.find(item => item.id === productId);

function isArabic() {
    return document.documentElement.lang === "ar";
}

function getProductName(item) {
    return isArabic() ? item.arabicName : item.name;
}

function getCategoryName(item) {
    return isArabic() ? item.arabicCategory : item.categoryName;
}

function getProductDescription(item) {
    return isArabic() ? item.arabicDescription : item.description;
}

function getProductUnits(item) {
    return `${item.units} ${isArabic() ? "وحدة في الكرتون" : "units per carton"}`;
}
/* =====================================
   UMC - DYNAMIC PRODUCT SEO
===================================== */

function updateProductSEO(item) {

    const arabic = isArabic();

    const name = `${getProductName(item)} ${item.weight}`;

    const title = arabic
        ? `${name} | المتحدة للقطن الطبي`
        : `${name} | United Medical Cotton`;

    const description = arabic
        ? `${item.arabicDescription} ${item.units} وحدة في الكرتون. الشركة المتحدة للقطن الطبي، السعودية.`
        : `${item.description} ${item.units} units per carton. United Medical Cotton, Saudi Arabia.`;

    const url =
        `https://umcjed.com/product-details.html?id=${item.id}`;

    const image =
        `https://umcjed.com/${item.image}`;

    document.title = title;

    // UPDATE META TAGS

    function setMeta(attribute, key, content) {

        let meta = document.head.querySelector(
            `meta[${attribute}="${key}"]`
        );

        if (!meta) {

            meta = document.createElement("meta");

            meta.setAttribute(attribute, key);

            document.head.appendChild(meta);

        }

        meta.setAttribute("content", content);

    }

    setMeta("name", "description", description);
    setMeta("name", "robots", "index, follow");

    // CANONICAL URL

    let canonical = document.head.querySelector(
        'link[rel="canonical"]'
    );

    if (!canonical) {

        canonical = document.createElement("link");

        canonical.rel = "canonical";

        document.head.appendChild(canonical);

    }

    canonical.href = url;

    // OPEN GRAPH

    setMeta("property", "og:type", "product");
    setMeta("property", "og:site_name", "United Medical Cotton");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:alt", name);
    setMeta("property", "og:locale", arabic ? "ar_SA" : "en_US");

    // PRODUCT STRUCTURED DATA

    let schema = document.getElementById("product-schema");

    if (!schema) {

        schema = document.createElement("script");

        schema.id = "product-schema";

        schema.type = "application/ld+json";

        document.head.appendChild(schema);

    }

    schema.textContent = JSON.stringify({

        "@context": "https://schema.org",

        "@type": "Product",

        "name": name,

        "description": description,

        "image": image,

        "url": url,

        "category": getCategoryName(item),

        "manufacturer": {

            "@type": "Organization",

            "name": "United Medical Cotton",

            "url": "https://umcjed.com/"

        },

        "additionalProperty": [

            {
                "@type": "PropertyValue",
                "name": "Package Weight",
                "value": item.weight
            },

            {
                "@type": "PropertyValue",
                "name": "Units per Carton",
                "value": item.units
            }

        ]

    });

}
function displayProduct() {
    if (!product) return;

    const productName = getProductName(product);
    const categoryName = getCategoryName(product);

    updateProductSEO(product);

    document.getElementById("breadcrumb-product").textContent =
        `${productName} ${product.weight}`;

    document.getElementById("detail-image").src = product.image;
    document.getElementById("detail-image").alt =
        `${productName} ${product.weight}`;

    document.getElementById("detail-category").textContent =
        categoryName.toUpperCase();

    document.getElementById("detail-name").textContent =
        `${productName} ${product.weight}`;

    document.getElementById("detail-description").textContent =
        getProductDescription(product);

    document.getElementById("detail-weight").textContent =
        product.weight;

    document.getElementById("detail-units").textContent =
        getProductUnits(product);

    document.getElementById("detail-category-name").textContent =
        categoryName;
}

function displayNotFound() {
    const container = document.querySelector(".product-details-container");

   container.innerHTML = `
    <div class="no-products">
        <h2>${isArabic() ? "المنتج غير موجود" : "Product Not Found"}</h2>
        <p>${isArabic() ? "المنتج الذي تبحث عنه غير موجود." : "The product you are looking for does not exist."}</p>
        <a href="index.html#products">${isArabic() ? "العودة إلى المنتجات ←" : "Back to Products →"}</a>
    </div>
`;
}

if (product) {
    displayProduct();
} else {
    displayNotFound();
}

// =================================
// UPDATE PRODUCT WHEN LANGUAGE CHANGES
// =================================

window.addEventListener("languageChanged", () => {
    if (product) {
        displayProduct();
    } else {
        displayNotFound();
    }
});

/* =====================================
   UMC - PRODUCT DETAILS QUOTE BUILDER
===================================== */

function initializeDetailQuoteBuilder() {

    if (!product) return;

    const minusButton = document.getElementById("detail-quantity-minus");
    const plusButton = document.getElementById("detail-quantity-plus");
    const quantityInput = document.getElementById("detail-quantity-value");
    const totalUnits = document.getElementById("detail-total-units");
    const addButton = document.getElementById("detail-add-quote");
    const feedback = document.getElementById("detail-quote-feedback");

    if (!minusButton || !plusButton || !quantityInput ||
        !totalUnits || !addButton || !feedback) return;

    let feedbackTimer;

    function getQuantity() {

        const quantity = Number(quantityInput.value);

        return Number.isSafeInteger(quantity) && quantity >= 1
            ? quantity
            : 1;
    }

    function updateTotalUnits() {

        const quantity = getQuantity();
        const total = quantity * product.units;

        totalUnits.textContent = isArabic()
            ? `${total.toLocaleString()} وحدة`
            : `${total.toLocaleString()} Units`;

        minusButton.disabled = quantity <= 1;
    }

    // INCREASE QUANTITY

    plusButton.addEventListener("click", () => {

        quantityInput.value = getQuantity() + 1;

        updateTotalUnits();

    });

    // DECREASE QUANTITY

    minusButton.addEventListener("click", () => {

        quantityInput.value = Math.max(1, getQuantity() - 1);

        updateTotalUnits();

    });

    // MANUAL QUANTITY INPUT

    quantityInput.addEventListener("input", updateTotalUnits);

    quantityInput.addEventListener("change", () => {

        quantityInput.value = getQuantity();

        updateTotalUnits();

    });

    // ADD PRODUCT TO QUOTE CART

    addButton.addEventListener("click", () => {

        const quantity = getQuantity();

        quantityInput.value = quantity;

        addToQuote(product.id, quantity);

        feedback.textContent = isArabic()
            ? `✓ تمت إضافة ${quantity} كرتون إلى طلب السعر`
            : `✓ ${quantity} carton(s) added to your quote`;

        feedback.hidden = false;

        clearTimeout(feedbackTimer);

        feedbackTimer = setTimeout(() => {

            feedback.hidden = true;

        }, 3500);

    });

    // UPDATE WHEN LANGUAGE CHANGES

    window.addEventListener("languageChanged", () => {

        updateTotalUnits();

        feedback.hidden = true;

    });

    updateTotalUnits();

}

document.addEventListener(
    "DOMContentLoaded",
    initializeDetailQuoteBuilder
);