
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
        image: "productts/ae7fe412-9500-4040-8fe5-031886715119.jpg"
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
        image: "productts/198a0023-03ce-4b47-bbdd-458158aeecfb.jpg"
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
        image: "productts/0f8e0248-c075-4f1c-b48c-72cf2982c699.jpg"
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
        image: "productts/faf37b6f-15b3-4011-8438-0d4063a694c4.jpg"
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
        image: "productts/2d09eb9d-4566-4b09-8ee0-e3a6ff288a92.jpg"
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
        image: "productts/866389b3-4def-4c2e-8782-c7bbd9dc9d9c.jpg"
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
        image: "productts/f173da2e-f8d6-4d97-94a8-9681bf6a5afb.jpg"
    }
];
const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("product-search");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCount = document.getElementById("product-count");

// Stop if the product catalog does not exist on this page
if (!productGrid || !searchInput || !productCount) {
    // No catalog on this page
} else {


let activeFilter = "all";

function isArabic() {
    return document.documentElement.lang === "ar";
}

function displayProducts() {

    const arabic = isArabic();
    const searchValue = searchInput.value.trim().toLowerCase();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            activeFilter === "all" ||
            product.category === activeFilter;

        const searchableText = [
            product.name,
            product.arabicName,
            product.weight,
            product.categoryName,
            product.arabicCategory
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchValue);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    productCount.textContent = arabic
        ? `${filteredProducts.length} منتجات`
        : `${filteredProducts.length} Products`;

    if (filteredProducts.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                <h3>${arabic ? "لم يتم العثور على منتجات" : "No products found"}</h3>
                <p>${arabic ? "جرّب البحث عن منتج آخر." : "Try searching for another product."}</p>
            </div>
        `;

        return;
    }

    filteredProducts.forEach(product => {

        const card = document.createElement("article");

        card.className = "product-card";

        const productName = arabic
            ? product.arabicName
            : product.name;

        const categoryName = arabic
            ? product.arabicCategory
            : product.categoryName;

        const unitsText = arabic
            ? `${product.units} وحدة في الكرتون`
            : `${product.units} units per carton`;

        const detailsText = arabic
            ? "عرض تفاصيل المنتج ←"
            : "View Product Details →";
const addToQuoteText = arabic
    ? "أضف إلى طلب السعر"
    : "Add to Quote";
        card.innerHTML = `
            <div class="product-image">
               <img
    src="${product.image}"
    alt="${productName} ${product.weight}"
    loading="lazy"
    decoding="async"
>
            </div>

            <div class="product-info">

                <span class="product-category">
                    ${categoryName}
                </span>

                <h3>
                    ${productName}
                    ${product.weight}
                </h3>

                <p>
                    ${unitsText}
                </p>

               <div class="product-card-actions">

    <a
        href="product-details.html?id=${product.id}"
        class="product-link"
    >
        ${detailsText}
    </a>
</div>

            </div>
        `;

        productGrid.appendChild(card);

    });
}

// SEARCH
searchInput.addEventListener("input", displayProducts);

// FILTERS
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        activeFilter = button.dataset.filter;

        displayProducts();

    });

});

// UPDATE PRODUCTS WHEN LANGUAGE CHANGES
window.addEventListener("languageChanged", displayProducts);

// INITIAL DISPLAY
displayProducts();
}
