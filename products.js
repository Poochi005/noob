/* =========================================================
   SHOPNOVA - PRODUCTS.JS
   Frontend Only
   HTML + CSS + JavaScript + Bootstrap
========================================================= */


/* =========================================================
   PRODUCT DATA
========================================================= */

const shopNovaProducts = [

    {
        id: 1,
        name: "Smart Watch Series 8",
        category: "Electronics",
        price: 199.99,
        oldPrice: 249.99,
        rating: 4.8,
        reviews: 128,
        image: "https://images.unsplash.com/photo-1544117519-31a4b719223d?auto=format&fit=crop&w=600&q=85",
        description: "Advanced smart watch with fitness tracking, notifications and modern design."
    },

    {
        id: 2,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 59.99,
        oldPrice: 89.99,
        rating: 4.7,
        reviews: 96,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=85",
        description: "Premium wireless headphones with clear sound and comfortable ear cushions."
    },

    {
        id: 3,
        name: "Travel Backpack",
        category: "Fashion",
        price: 29.99,
        oldPrice: 49.99,
        rating: 4.6,
        reviews: 75,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=85",
        description: "Stylish and durable backpack perfect for travel, college and everyday use."
    },

    {
        id: 4,
        name: "Sports Shoes",
        category: "Fashion",
        price: 49.99,
        oldPrice: 79.99,
        rating: 4.8,
        reviews: 110,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=85",
        description: "Comfortable sports shoes designed for walking, running and everyday activities."
    },

    {
        id: 5,
        name: "Luxury Perfume",
        category: "Beauty & Health",
        price: 24.99,
        oldPrice: 39.99,
        rating: 4.5,
        reviews: 64,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=85",
        description: "Elegant fragrance with a premium long-lasting scent."
    },

    {
        id: 6,
        name: "The Psychology of Money",
        category: "Books & Stationery",
        price: 14.99,
        oldPrice: 24.99,
        rating: 4.9,
        reviews: 87,
        image: "https://images.unsplash.com/photo-1589998059171-988d887df646?auto=format&fit=crop&w=600&q=85",
        description: "A popular book about money, investing, wealth and financial behaviour."
    },

    {
        id: 7,
        name: "Smartphone Pro Max",
        category: "Electronics",
        price: 699.99,
        oldPrice: 799.99,
        rating: 4.8,
        reviews: 245,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=85",
        description: "Powerful smartphone with a high-quality display and advanced camera."
    },

    {
        id: 8,
        name: "Laptop Pro",
        category: "Electronics",
        price: 899.99,
        oldPrice: 999.99,
        rating: 4.9,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=85",
        description: "High-performance laptop suitable for work, study and entertainment."
    },

    {
        id: 9,
        name: "Classic Cotton T-Shirt",
        category: "Fashion",
        price: 19.99,
        oldPrice: 29.99,
        rating: 4.5,
        reviews: 82,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=85",
        description: "Soft and comfortable cotton T-shirt suitable for everyday wear."
    },

    {
        id: 10,
        name: "Modern Table Lamp",
        category: "Home & Kitchen",
        price: 34.99,
        oldPrice: 49.99,
        rating: 4.6,
        reviews: 53,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=85",
        description: "Modern decorative table lamp for bedroom, office and living room."
    },

    {
        id: 11,
        name: "Coffee Maker",
        category: "Home & Kitchen",
        price: 79.99,
        oldPrice: 109.99,
        rating: 4.7,
        reviews: 91,
        image: "https://images.unsplash.com/photo-1517668808823-f9b990bfbf9b?auto=format&fit=crop&w=600&q=85",
        description: "Easy-to-use coffee maker for delicious coffee at home."
    },

    {
        id: 12,
        name: "Skincare Face Serum",
        category: "Beauty & Health",
        price: 22.99,
        oldPrice: 34.99,
        rating: 4.6,
        reviews: 71,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=85",
        description: "Lightweight face serum designed for a fresh and healthy-looking skin."
    }

];



/* =========================================================
   GET PRODUCTS
========================================================= */

function getProducts() {

    return shopNovaProducts;

}



/* =========================================================
   GET PRODUCT BY ID
========================================================= */

function getProductById(id) {

    return shopNovaProducts.find(
        product => product.id === Number(id)
    );

}



/* =========================================================
   STAR RATING
========================================================= */

function generateStars(rating) {

    let stars = "";

    for (let i = 1; i <= 5; i++) {

        if (i <= Math.floor(rating)) {

            stars += `
                <i class="bi bi-star-fill text-warning"></i>
            `;

        } else if (i - rating < 1) {

            stars += `
                <i class="bi bi-star-half text-warning"></i>
            `;

        } else {

            stars += `
                <i class="bi bi-star text-warning"></i>
            `;

        }

    }

    return stars;

}



/* =========================================================
   PRODUCT CARD
========================================================= */

function createProductCard(product) {

    return `

        <div class="col-12 col-sm-6 col-lg-4 col-xl-3">

            <div class="product-card h-100">

                <div class="product-image-wrapper">

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="product-image"
                        loading="lazy"
                    >

                    <button
                        class="wishlist-btn"
                        onclick="toggleWishlist(${product.id})"
                        title="Add to Wishlist"
                    >

                        <i
                            class="bi bi-heart"
                            id="wishlist-icon-${product.id}"
                        ></i>

                    </button>

                </div>


                <div class="product-card-body">

                    <small class="text-primary fw-semibold">
                        ${product.category}
                    </small>


                    <h5 class="product-title mt-2">

                        ${product.name}

                    </h5>


                    <div class="product-rating mb-2">

                        ${generateStars(product.rating)}

                        <small class="text-muted ms-1">

                            (${product.reviews})

                        </small>

                    </div>


                    <div class="product-price mb-3">

                        <span class="fw-bold fs-5">

                            $${product.price.toFixed(2)}

                        </span>


                        <del class="text-muted ms-2">

                            $${product.oldPrice.toFixed(2)}

                        </del>

                    </div>


                    <button
                        class="btn btn-primary w-100"
                        onclick="addToCart(${product.id})"
                    >

                        <i class="bi bi-cart-plus me-2"></i>

                        Add to Cart

                    </button>

                </div>

            </div>

        </div>

    `;

}



/* =========================================================
   LOAD FEATURED PRODUCTS - INDEX PAGE
========================================================= */

function loadFeaturedProducts() {

    const container =
        document.getElementById(
            "featuredProducts"
        );


    if (!container) {

        return;

    }


    /*
     * Display first 6 products
     */

    const featured =
        shopNovaProducts.slice(0, 6);


    container.innerHTML =
        featured
        .map(createProductCard)
        .join("");


    updateCartCount();

    updateWishlistCount();

}



/* =========================================================
   LOAD ALL PRODUCTS - PRODUCTS PAGE
========================================================= */

function loadAllProducts() {

    const container =
        document.getElementById(
            "productsContainer"
        );


    if (!container) {

        return;

    }


    container.innerHTML =
        shopNovaProducts
        .map(createProductCard)
        .join("");


    updateCartCount();

    updateWishlistCount();

}



/* =========================================================
   ADD TO CART
========================================================= */

function addToCart(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        return;

    }


    let cart = [];

    try {

        cart =
            JSON.parse(
                localStorage.getItem(
                    "shopNovaCart"
                )
            ) || [];

    } catch (error) {

        cart = [];

    }


    const existing =
        cart.find(
            item =>
            Number(item.id) ===
            Number(productId)
        );


    if (existing) {

        existing.quantity =
            Number(existing.quantity || 1) + 1;

    } else {

        cart.push({

            id: product.id,

            name: product.name,

            category: product.category,

            price: product.price,

            image: product.image,

            quantity: 1

        });

    }


    localStorage.setItem(
        "shopNovaCart",
        JSON.stringify(cart)
    );


    updateCartCount();


    showShopNovaMessage(
        `${product.name} added to cart!`
    );

}



/* =========================================================
   WISHLIST
========================================================= */

function toggleWishlist(productId) {

    const product =
        getProductById(productId);


    if (!product) {

        return;

    }


    let wishlist = [];

    try {

        wishlist =
            JSON.parse(
                localStorage.getItem(
                    "shopNovaWishlist"
                )
            ) || [];

    } catch (error) {

        wishlist = [];

    }


    const existingIndex =
        wishlist.findIndex(
            item =>
            Number(item.id) ===
            Number(productId)
        );


    if (existingIndex !== -1) {

        wishlist.splice(
            existingIndex,
            1
        );


        showShopNovaMessage(
            `${product.name} removed from wishlist.`
        );

    } else {

        wishlist.push({

            id: product.id,

            name: product.name,

            category: product.category,

            price: product.price,

            oldPrice: product.oldPrice,

            rating: product.rating,

            reviews: product.reviews,

            image: product.image

        });


        showShopNovaMessage(
            `${product.name} added to wishlist!`
        );

    }


    localStorage.setItem(
        "shopNovaWishlist",
        JSON.stringify(wishlist)
    );


    updateWishlistCount();


    updateWishlistIcons();

}



/* =========================================================
   UPDATE CART COUNT
========================================================= */

function updateCartCount() {

    let cart = [];

    try {

        cart =
            JSON.parse(
                localStorage.getItem(
                    "shopNovaCart"
                )
            ) || [];

    } catch (error) {

        cart = [];

    }


    const count =
        cart.reduce(
            (
                total,
                item
            ) => {

                return total +
                    Number(
                        item.quantity || 1
                    );

            },
            0
        );


    const elements =
        document.querySelectorAll(
            "#cartCount"
        );


    elements.forEach(
        element => {

            element.textContent =
                count;

        }
    );

}



/* =========================================================
   UPDATE WISHLIST COUNT
========================================================= */

function updateWishlistCount() {

    let wishlist = [];

    try {

        wishlist =
            JSON.parse(
                localStorage.getItem(
                    "shopNovaWishlist"
                )
            ) || [];

    } catch (error) {

        wishlist = [];

    }


    const elements =
        document.querySelectorAll(
            "#wishlistCount"
        );


    elements.forEach(
        element => {

            element.textContent =
                wishlist.length;

        }
    );

}



/* =========================================================
   UPDATE WISHLIST HEART ICONS
========================================================= */

function updateWishlistIcons() {

    let wishlist = [];

    try {

        wishlist =
            JSON.parse(
                localStorage.getItem(
                    "shopNovaWishlist"
                )
            ) || [];

    } catch (error) {

        wishlist = [];

    }


    shopNovaProducts.forEach(
        product => {

            const icon =
                document.getElementById(
                    `wishlist-icon-${product.id}`
                );


            if (!icon) {

                return;

            }


            const exists =
                wishlist.some(
                    item =>
                    Number(item.id) ===
                    Number(product.id)
                );


            if (exists) {

                icon.classList.remove(
                    "bi-heart"
                );

                icon.classList.add(
                    "bi-heart-fill"
                );

                icon.classList.add(
                    "text-danger"
                );

            } else {

                icon.classList.remove(
                    "bi-heart-fill"
                );

                icon.classList.add(
                    "bi-heart"
                );

                icon.classList.remove(
                    "text-danger"
                );

            }

        }
    );

}



/* =========================================================
   SEARCH PRODUCTS
========================================================= */

function searchProducts(keyword) {

    const search =
        String(keyword || "")
        .toLowerCase()
        .trim();


    if (!search) {

        return shopNovaProducts;

    }


    return shopNovaProducts.filter(
        product =>

        product.name
        .toLowerCase()
        .includes(search)

        ||

        product.category
        .toLowerCase()
        .includes(search)

    );

}



/* =========================================================
   FILTER BY CATEGORY
========================================================= */

function filterProductsByCategory(
    category
) {

    if (!category ||
        category === "All"
    ) {

        return shopNovaProducts;

    }


    return shopNovaProducts.filter(
        product =>
        product.category
        .toLowerCase() ===
        category
        .toLowerCase()
    );

}



/* =========================================================
   SHOW MESSAGE
========================================================= */

function showShopNovaMessage(
    message
) {

    /*
     * If Bootstrap toast exists
     */

    let toastContainer =
        document.getElementById(
            "shopNovaToastContainer"
        );


    if (!toastContainer) {

        toastContainer =
            document.createElement(
                "div"
            );


        toastContainer.id =
            "shopNovaToastContainer";


        toastContainer.className =
            "toast-container position-fixed bottom-0 end-0 p-3";


        document.body.appendChild(
            toastContainer
        );

    }


    const toast =
        document.createElement(
            "div"
        );


    toast.className =
        "toast align-items-center text-bg-dark border-0";


    toast.setAttribute(
        "role",
        "alert"
    );


    toast.innerHTML = `

        <div class="d-flex">

            <div class="toast-body">

                <i
                    class="bi bi-check-circle-fill text-success me-2"
                ></i>

                ${message}

            </div>


            <button
                type="button"
                class="btn-close btn-close-white me-2 m-auto"
                data-bs-dismiss="toast"
            ></button>

        </div>

    `;


    toastContainer.appendChild(
        toast
    );


    if (
        typeof bootstrap !==
        "undefined"
    ) {

        const bsToast =
            new bootstrap.Toast(
                toast, {
                    delay: 2500
                }
            );


        bsToast.show();


        toast.addEventListener(
            "hidden.bs.toast",
            function() {

                toast.remove();

            }
        );

    } else {

        setTimeout(
            () => {

                toast.remove();

            },
            2500
        );

    }

}



/* =========================================================
   PRODUCT DETAILS
========================================================= */

function openProductDetails(
    productId
) {

    localStorage.setItem(
        "selectedProductId",
        productId
    );


    window.location.href =
        "product-details.html";

}



/* =========================================================
   INITIALIZE
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        /*
         * INDEX PAGE
         */

        loadFeaturedProducts();


        /*
         * PRODUCTS PAGE
         */

        loadAllProducts();


        /*
         * Update counts
         */

        updateCartCount();

        updateWishlistCount();

        updateWishlistIcons();

    }
);