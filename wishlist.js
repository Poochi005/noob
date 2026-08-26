/* =========================================================
   SHOPNOVA - WISHLIST.JS
   Online E-Commerce Shopping Management System

   Technologies:
   HTML + CSS + JavaScript + Bootstrap

   Features:
   - Load wishlist products
   - Add/remove wishlist
   - Move wishlist item to cart
   - Move all items to cart
   - Product details navigation
   - Wishlist count
   - Empty wishlist UI
   - Clear wishlist
   - Search wishlist
   - Sort wishlist
========================================================= */


/* =========================================================
   STORAGE KEYS
========================================================= */

const WISHLIST_STORAGE_KEY =
    "shopNovaWishlist";

const CART_STORAGE_KEY =
    "shopNovaCart";


/* =========================================================
   GLOBAL VARIABLES
========================================================= */

let wishlistProducts = [];

let currentWishlistSearch = "";

let currentWishlistSort = "default";


/* =========================================================
   GET PRODUCTS
========================================================= */

function getAllProductsForWishlist() {

    /*
       products.js must define:
       const products = [...]
       or
       let products = [...]
    */

    if (
        typeof products === "undefined"
    ) {

        console.error(
            "products.js is not loaded."
        );

        return [];

    }


    return products;

}


/* =========================================================
   GET WISHLIST IDS
========================================================= */

function getWishlistIds() {

    try {

        const wishlist =
            JSON.parse(
                localStorage.getItem(
                    WISHLIST_STORAGE_KEY
                )
            );


        if (!Array.isArray(wishlist)) {

            return [];

        }


        return wishlist.map(
            id => Number(id)
        );

    } catch (error) {

        console.error(
            "Unable to read wishlist:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE WISHLIST IDS
========================================================= */

function saveWishlistIds(
    wishlist
) {

    localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(
            wishlist
        )
    );

}


/* =========================================================
   GET CART
========================================================= */

function getWishlistCart() {

    try {

        const cart =
            JSON.parse(
                localStorage.getItem(
                    CART_STORAGE_KEY
                )
            );


        if (!Array.isArray(cart)) {

            return [];

        }


        return cart;

    } catch (error) {

        console.error(
            "Unable to read cart:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE CART
========================================================= */

function saveWishlistCart(
    cart
) {

    localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(
            cart
        )
    );

}


/* =========================================================
   LOAD WISHLIST
========================================================= */

function loadWishlist() {

    const allProducts =
        getAllProductsForWishlist();


    const wishlistIds =
        getWishlistIds();


    wishlistProducts =
        allProducts.filter(
            product =>
            wishlistIds.includes(
                Number(product.id)
            )
        );


    renderWishlist();

    updateWishlistCount();

}


/* =========================================================
   RENDER WISHLIST
========================================================= */

function renderWishlist() {

    const container =
        document.getElementById(
            "wishlistContainer"
        );


    if (!container) {

        console.warn(
            "wishlistContainer not found."
        );

        return;

    }


    let filteredProducts = [...wishlistProducts];


    /* =====================================================
       SEARCH
    ===================================================== */

    if (
        currentWishlistSearch
    ) {

        const search =
            currentWishlistSearch
            .toLowerCase()
            .trim();


        filteredProducts =
            filteredProducts.filter(
                product => {

                    const name =
                        String(
                            product.name || ""
                        ).toLowerCase();


                    const category =
                        String(
                            product.category || ""
                        ).toLowerCase();


                    const description =
                        String(
                            product.description || ""
                        ).toLowerCase();


                    return (
                        name.includes(search) ||
                        category.includes(search) ||
                        description.includes(search)
                    );

                }
            );

    }


    /* =====================================================
       SORT
    ===================================================== */

    filteredProducts =
        sortWishlistProducts(
            filteredProducts
        );


    /* =====================================================
       EMPTY WISHLIST
    ===================================================== */

    if (
        wishlistProducts.length === 0
    ) {

        renderEmptyWishlist(
            container
        );

        return;

    }


    /* =====================================================
       NO SEARCH RESULTS
    ===================================================== */

    if (
        filteredProducts.length === 0
    ) {

        container.innerHTML = `

            <div
                class="col-12 text-center py-5"
            >

                <div
                    class="wishlist-empty-icon mx-auto mb-4"
                    style="
                        width:90px;
                        height:90px;
                        border-radius:50%;
                        background:#f8f0ff;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        font-size:38px;
                        color:#7c3aed;
                    "
                >

                    <i
                        class="bi bi-search"
                    ></i>

                </div>


                <h3>
                    No Products Found
                </h3>


                <p
                    class="text-muted"
                >
                    No wishlist products match your search.
                </p>


                <button
                    class="btn btn-outline-primary"
                    onclick="clearWishlistSearch()"
                >

                    <i
                        class="bi bi-x-circle me-2"
                    ></i>

                    Clear Search

                </button>

            </div>

        `;

        return;

    }


    /* =====================================================
       PRODUCT CARDS
    ===================================================== */

    container.innerHTML =
        filteredProducts
        .map(
            product =>
            createWishlistCard(
                product
            )
        )
        .join("");

}


/* =========================================================
   CREATE WISHLIST CARD
========================================================= */

function createWishlistCard(
    product
) {

    const discount =
        getWishlistDiscount(
            product.price,
            product.oldPrice
        );


    const rating =
        Number(
            product.rating || 0
        );


    const reviews =
        Number(
            product.reviews || 0
        );


    return `

        <div
            class="
                col-12
                col-sm-6
                col-md-6
                col-lg-4
                col-xl-3
                mb-4
            "
        >

            <div
                class="
                    card
                    wishlist-product-card
                    h-100
                    border-0
                    shadow-sm
                "
                style="
                    border-radius:18px;
                    overflow:hidden;
                    transition:all .3s ease;
                "
            >

                <!-- IMAGE -->

                <div
                    class="position-relative"
                    style="
                        background:#f8f9fa;
                        cursor:pointer;
                    "
                    onclick="
                        viewWishlistProduct(
                            ${product.id}
                        )
                    "
                >

                    ${
                        discount > 0
                        ?
                        `
                        <span
                            class="
                                position-absolute
                                top-0
                                start-0
                                badge
                                bg-danger
                                m-3
                                px-3
                                py-2
                            "
                            style="
                                z-index:2;
                                border-radius:20px;
                            "
                        >
                            ${discount}% OFF
                        </span>
                        `
                        :
                        ""
                    }


                    <button
                        type="button"
                        class="
                            wishlist-remove-btn
                            btn
                            btn-light
                            position-absolute
                            top-0
                            end-0
                            m-3
                            rounded-circle
                            shadow-sm
                        "
                        style="
                            width:42px;
                            height:42px;
                            z-index:3;
                        "
                        onclick="
                            event.stopPropagation();
                            removeFromWishlist(
                                ${product.id}
                            );
                        "
                        title="Remove from wishlist"
                    >

                        <i
                            class="
                                bi
                                bi-heart-fill
                                text-danger
                            "
                        ></i>

                    </button>


                    <img
                        src="${product.image}"
                        alt="${escapeWishlistHTML(product.name)}"
                        class="card-img-top"
                        style="
                            height:250px;
                            object-fit:contain;
                            padding:20px;
                        "
                        onerror="
                            this.src='https://via.placeholder.com/500x500?text=Product'
                        "
                    >

                </div>


                <!-- PRODUCT INFO -->

                <div
                    class="card-body d-flex flex-column p-4"
                >

                    <small
                        class="text-uppercase text-muted fw-semibold mb-1"
                    >
                        ${escapeWishlistHTML(
                            product.category || "Product"
                        )}
                    </small>


                    <h5
                        class="card-title fw-bold mb-2"
                        style="
                            cursor:pointer;
                            min-height:48px;
                        "
                        onclick="
                            viewWishlistProduct(
                                ${product.id}
                            )
                        "
                    >

                        ${escapeWishlistHTML(
                            product.name
                        )}

                    </h5>


                    <!-- RATING -->

                    <div
                        class="
                            d-flex
                            align-items-center
                            gap-2
                            mb-2
                        "
                    >

                        <span
                            class="text-warning"
                        >
                            ${createWishlistStars(
                                rating
                            )}
                        </span>


                        <small
                            class="text-muted"
                        >
                            ${rating.toFixed(1)}
                            (${reviews})
                        </small>

                    </div>


                    <!-- PRICE -->

                    <div
                        class="
                            d-flex
                            align-items-center
                            gap-2
                            mb-3
                        "
                    >

                        <span
                            class="
                                fs-5
                                fw-bold
                                text-primary
                            "
                        >
                            ${formatWishlistPrice(
                                product.price
                            )}
                        </span>


                        ${
                            product.oldPrice
                            ?
                            `
                            <del
                                class="text-muted"
                            >
                                ${formatWishlistPrice(
                                    product.oldPrice
                                )}
                            </del>
                            `
                            :
                            ""
                        }

                    </div>


                    <!-- BUTTONS -->

                    <div
                        class="mt-auto"
                    >

                        <button
                            type="button"
                            class="
                                btn
                                btn-primary
                                w-100
                                mb-2
                            "
                            onclick="
                                addWishlistProductToCart(
                                    ${product.id}
                                )
                            "
                        >

                            <i
                                class="
                                    bi
                                    bi-cart-plus
                                    me-2
                                "
                            ></i>

                            Add to Cart

                        </button>


                        <button
                            type="button"
                            class="
                                btn
                                btn-outline-secondary
                                w-100
                            "
                            onclick="
                                viewWishlistProduct(
                                    ${product.id}
                                )
                            "
                        >

                            <i
                                class="
                                    bi
                                    bi-eye
                                    me-2
                                "
                            ></i>

                            View Details

                        </button>

                    </div>

                </div>

            </div>

        </div>

    `;

}


/* =========================================================
   EMPTY WISHLIST
========================================================= */

function renderEmptyWishlist(
    container
) {

    container.innerHTML = `

        <div
            class="col-12"
        >

            <div
                class="
                    text-center
                    py-5
                    px-3
                "
            >

                <div
                    class="
                        mx-auto
                        mb-4
                    "
                    style="
                        width:110px;
                        height:110px;
                        border-radius:50%;
                        background:#f8f0ff;
                        display:flex;
                        align-items:center;
                        justify-content:center;
                        font-size:48px;
                        color:#7c3aed;
                    "
                >

                    <i
                        class="bi bi-heart"
                    ></i>

                </div>


                <h2
                    class="fw-bold"
                >
                    Your Wishlist is Empty
                </h2>


                <p
                    class="
                        text-muted
                        mx-auto
                        mb-4
                    "
                    style="
                        max-width:500px;
                    "
                >
                    Save your favorite products here
                    and come back whenever you're ready
                    to shop.
                </p>


                <a
                    href="products.html"
                    class="
                        btn
                        btn-primary
                        px-4
                        py-3
                    "
                >

                    <i
                        class="
                            bi
                            bi-bag-heart
                            me-2
                        "
                    ></i>

                    Start Shopping

                </a>

            </div>

        </div>

    `;

}


/* =========================================================
   REMOVE FROM WISHLIST
========================================================= */

function removeFromWishlist(
    productId
) {

    let wishlist =
        getWishlistIds();


    wishlist =
        wishlist.filter(
            id =>
                Number(id) !==
                Number(productId)
        );


    saveWishlistIds(
        wishlist
    );


    const product =
        getAllProductsForWishlist()
            .find(
                item =>
                    Number(item.id) ===
                    Number(productId)
            );


    if (product) {

        showWishlistToast(
            product.name +
            " removed from wishlist."
        );

    }


    loadWishlist();

}


/* =========================================================
   ADD TO WISHLIST
========================================================= */

function addToWishlist(
    productId
) {

    let wishlist =
        getWishlistIds();


    const numericId =
        Number(productId);


    if (
        !wishlist.includes(
            numericId
        )
    ) {

        wishlist.push(
            numericId
        );


        saveWishlistIds(
            wishlist
        );


        showWishlistToast(
            "Product added to wishlist."
        );

    }


    loadWishlist();

}


/* =========================================================
   TOGGLE WISHLIST
========================================================= */

function toggleWishlist(
    productId
) {

    let wishlist =
        getWishlistIds();


    const numericId =
        Number(productId);


    const index =
        wishlist.indexOf(
            numericId
        );


    if (
        index !== -1
    ) {

        wishlist.splice(
            index,
            1
        );


        showWishlistToast(
            "Removed from wishlist."
        );

    } else {

        wishlist.push(
            numericId
        );


        showWishlistToast(
            "Added to wishlist."
        );

    }


    saveWishlistIds(
        wishlist
    );


    loadWishlist();

}


/* =========================================================
   ADD WISHLIST PRODUCT TO CART
========================================================= */

function addWishlistProductToCart(
    productId
) {

    const allProducts =
        getAllProductsForWishlist();


    const product =
        allProducts.find(
            item =>
                Number(item.id) ===
                Number(productId)
        );


    if (!product) {

        showWishlistToast(
            "Product not found."
        );

        return;

    }


    let cart =
        getWishlistCart();


    const existing =
        cart.find(
            item =>
                Number(item.id) ===
                Number(product.id)
        );


    if (existing) {

        existing.quantity =
            Number(
                existing.quantity || 1
            ) + 1;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveWishlistCart(
        cart
    );


    updateWishlistCartCount();


    showWishlistToast(
        product.name +
        " added to cart!"
    );

}


/* =========================================================
   MOVE ALL TO CART
========================================================= */

function moveAllWishlistToCart() {

    if (
        wishlistProducts.length === 0
    ) {

        showWishlistToast(
            "Your wishlist is empty."
        );

        return;

    }


    let cart =
        getWishlistCart();


    wishlistProducts.forEach(
        product => {

            const existing =
                cart.find(
                    item =>
                        Number(item.id) ===
                        Number(product.id)
                );


            if (existing) {

                existing.quantity =
                    Number(
                        existing.quantity || 1
                    ) + 1;

            } else {

                cart.push({

                    ...product,

                    quantity: 1

                });

            }

        }
    );


    saveWishlistCart(
        cart
    );


    updateWishlistCartCount();


    showWishlistToast(
        "All wishlist products added to cart!"
    );

}


/* =========================================================
   CLEAR WISHLIST
========================================================= */

function clearWishlist() {

    if (
        wishlistProducts.length === 0
    ) {

        showWishlistToast(
            "Wishlist is already empty."
        );

        return;

    }


    const confirmed =
        confirm(
            "Are you sure you want to clear your entire wishlist?"
        );


    if (!confirmed) {

        return;

    }


    saveWishlistIds(
        []
    );


    wishlistProducts =
        [];


    renderWishlist();

    updateWishlistCount();


    showWishlistToast(
        "Wishlist cleared."
    );

}


/* =========================================================
   VIEW PRODUCT
========================================================= */

function viewWishlistProduct(
    productId
) {

    /*
       Store selected product as backup
       for product-details.js
    */

    const product =
        getAllProductsForWishlist()
            .find(
                item =>
                    Number(item.id) ===
                    Number(productId)
            );


    if (product) {

        localStorage.setItem(
            "selectedProduct",
            JSON.stringify(
                product
            )
        );

    }


    window.location.href =
        "product-details.html?id=" +
        productId;

}


/* =========================================================
   WISHLIST COUNT
========================================================= */

function updateWishlistCount() {

    const count =
        getWishlistIds().length;


    document
        .querySelectorAll(
            "#wishlistCount, [data-wishlist-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    count;

            }
        );

}


/* =========================================================
   CART COUNT
========================================================= */

function updateWishlistCartCount() {

    const cart =
        getWishlistCart();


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


    document
        .querySelectorAll(
            "#cartCount, [data-cart-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    count;

            }
        );

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatWishlistPrice(
    price
) {

    return "₹" +
        Number(
            price || 0
        ).toLocaleString(
            "en-IN"
        );

}


/* =========================================================
   DISCOUNT CALCULATION
========================================================= */

function getWishlistDiscount(
    price,
    oldPrice
) {

    if (
        !oldPrice ||
        Number(oldPrice) <=
        Number(price)
    ) {

        return 0;

    }


    return Math.round(
        (
            (
                Number(oldPrice) -
                Number(price)
            ) /
            Number(oldPrice)
        ) *
        100
    );

}


/* =========================================================
   CREATE RATING STARS
========================================================= */

function createWishlistStars(
    rating
) {

    rating =
        Number(rating || 0);


    let stars = "";


    const fullStars =
        Math.floor(rating);


    const hasHalf =
        rating % 1 >= 0.5;


    for (
        let i = 0;
        i < fullStars;
        i++
    ) {

        stars +=
            '<i class="bi bi-star-fill"></i>';

    }


    if (hasHalf) {

        stars +=
            '<i class="bi bi-star-half"></i>';

    }


    const emptyStars =
        5 -
        fullStars -
        (hasHalf ? 1 : 0);


    for (
        let i = 0;
        i < emptyStars;
        i++
    ) {

        stars +=
            '<i class="bi bi-star"></i>';

    }


    return stars;

}


/* =========================================================
   SEARCH WISHLIST
========================================================= */

function searchWishlist(
    value
) {

    currentWishlistSearch =
        value || "";


    renderWishlist();

}


/* =========================================================
   CLEAR SEARCH
========================================================= */

function clearWishlistSearch() {

    currentWishlistSearch =
        "";


    const searchInput =
        document.getElementById(
            "wishlistSearch"
        );


    if (searchInput) {

        searchInput.value =
            "";

    }


    renderWishlist();

}


/* =========================================================
   SORT WISHLIST
========================================================= */

function sortWishlist(
    value
) {

    currentWishlistSort =
        value || "default";


    renderWishlist();

}


/* =========================================================
   SORT PRODUCTS
========================================================= */

function sortWishlistProducts(
    productsToSort
) {

    const sorted =
        [...productsToSort];


    switch (
        currentWishlistSort
    ) {

        case "price-low":

            sorted.sort(
                (
                    a,
                    b
                ) =>
                    Number(a.price) -
                    Number(b.price)
            );

            break;


        case "price-high":

            sorted.sort(
                (
                    a,
                    b
                ) =>
                    Number(b.price) -
                    Number(a.price)
            );

            break;


        case "name-az":

            sorted.sort(
                (
                    a,
                    b
                ) =>
                    String(a.name)
                        .localeCompare(
                            String(b.name)
                        )
            );

            break;


        case "name-za":

            sorted.sort(
                (
                    a,
                    b
                ) =>
                    String(b.name)
                        .localeCompare(
                            String(a.name)
                        )
            );

            break;


        case "rating":

            sorted.sort(
                (
                    a,
                    b
                ) =>
                    Number(b.rating || 0) -
                    Number(a.rating || 0)
            );

            break;


        default:

            break;

    }


    return sorted;

}


/* =========================================================
   TOAST
========================================================= */

function showWishlistToast(
    message
) {

    const toast =
        document.getElementById(
            "wishlistToast"
        );


    const toastMessage =
        document.getElementById(
            "wishlistToastMessage"
        );


    if (
        toast &&
        toastMessage &&
        typeof bootstrap !==
        "undefined"
    ) {

        toastMessage.textContent =
            message;


        const bootstrapToast =
            bootstrap.Toast
                .getOrCreateInstance(
                    toast
                );


        bootstrapToast.show();


        return;

    }


    /* Fallback */

    console.log(
        message
    );

}


/* =========================================================
   ESCAPE HTML
========================================================= */

function escapeWishlistHTML(
    value
) {

    if (
        value === null ||
        value === undefined
    ) {

        return "";

    }


    return String(value)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================================
   INITIALIZE SEARCH
========================================================= */

function initializeWishlistSearch() {

    const searchInput =
        document.getElementById(
            "wishlistSearch"
        );


    if (!searchInput) {

        return;

    }


    searchInput.addEventListener(
        "input",
        function() {

            searchWishlist(
                this.value
            );

        }
    );

}


/* =========================================================
   INITIALIZE SORT
========================================================= */

function initializeWishlistSort() {

    const sortSelect =
        document.getElementById(
            "wishlistSort"
        );


    if (!sortSelect) {

        return;

    }


    sortSelect.addEventListener(
        "change",
        function() {

            sortWishlist(
                this.value
            );

        }
    );

}


/* =========================================================
   INITIALIZE WISHLIST PAGE
========================================================= */

function initializeWishlist() {

    loadWishlist();

    updateWishlistCartCount();

    initializeWishlistSearch();

    initializeWishlistSort();

}


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initializeWishlist();

    }
);