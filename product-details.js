/* =========================================================
   SHOPNOVA - PRODUCT DETAILS.JS
   Online E-Commerce Shopping Management System
   HTML + CSS + JavaScript + Bootstrap
========================================================= */


/* =========================================================
   STORAGE KEYS
========================================================= */

const PRODUCT_CART_KEY = "shopNovaCart";

const PRODUCT_WISHLIST_KEY = "shopNovaWishlist";


/* =========================================================
   GET PRODUCT ID FROM URL
========================================================= */

function getProductIdFromURL() {

    const params =
        new URLSearchParams(
            window.location.search
        );

    const id =
        params.get("id");

    if (id) {

        return Number(id);

    }


    /* Fallback to localStorage */

    const selectedProduct =
        JSON.parse(
            localStorage.getItem(
                "selectedProduct"
            )
        );


    if (
        selectedProduct &&
        selectedProduct.id
    ) {

        return Number(
            selectedProduct.id
        );

    }


    return null;

}


/* =========================================================
   GET PRODUCT
========================================================= */

function getSelectedProduct() {

    const productId =
        getProductIdFromURL();


    if (!productId) {

        return null;

    }


    /*
       products comes from products.js
    */

    if (
        typeof products ===
        "undefined"
    ) {

        console.error(
            "products.js must be loaded before product-details.js"
        );

        return null;

    }


    return products.find(
        product =>
        Number(product.id) ===
        Number(productId)
    ) || null;

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatProductPrice(
    price
) {

    return "₹" +
        Number(price)
        .toLocaleString(
            "en-IN"
        );

}


/* =========================================================
   DISCOUNT
========================================================= */

function getProductDiscount(
    price,
    oldPrice
) {

    if (!oldPrice ||
        oldPrice <= price
    ) {

        return 0;

    }


    return Math.round(
        (
            (oldPrice - price) /
            oldPrice
        ) * 100
    );

}


/* =========================================================
   STAR RATING
========================================================= */

function createRatingStars(
    rating
) {

    let stars = "";

    const fullStars =
        Math.floor(rating);

    const hasHalfStar =
        rating % 1 >= 0.5;


    for (
        let i = 0; i < fullStars; i++
    ) {

        stars +=
            '<i class="bi bi-star-fill"></i>';

    }


    if (hasHalfStar) {

        stars +=
            '<i class="bi bi-star-half"></i>';

    }


    const emptyStars =
        5 -
        fullStars -
        (hasHalfStar ? 1 : 0);


    for (
        let i = 0; i < emptyStars; i++
    ) {

        stars +=
            '<i class="bi bi-star"></i>';

    }


    return stars;

}


/* =========================================================
   LOAD PRODUCT DETAILS
========================================================= */

function loadProductDetails() {

    const product =
        getSelectedProduct();


    if (!product) {

        showProductNotFound();

        return;

    }


    /* Product name */

    setText(
        "productName",
        product.name
    );


    /* Category */

    setText(
        "productCategory",
        product.category
    );


    /* Description */

    setText(
        "productDescription",
        product.description
    );


    /* Price */

    setText(
        "productPrice",
        formatProductPrice(
            product.price
        )
    );


    /* Old price */

    const oldPrice =
        document.getElementById(
            "productOldPrice"
        );


    if (oldPrice) {

        if (product.oldPrice) {

            oldPrice.textContent =
                formatProductPrice(
                    product.oldPrice
                );

            oldPrice.style.display =
                "inline";

        } else {

            oldPrice.style.display =
                "none";

        }

    }


    /* Discount */

    const discount =
        getProductDiscount(
            product.price,
            product.oldPrice
        );


    const discountElement =
        document.getElementById(
            "productDiscount"
        );


    if (discountElement) {

        if (discount > 0) {

            discountElement.textContent =
                discount + "% OFF";

            discountElement.style.display =
                "inline-block";

        } else {

            discountElement.style.display =
                "none";

        }

    }


    /* Rating */

    const ratingStars =
        document.getElementById(
            "productRating"
        );


    if (ratingStars) {

        ratingStars.innerHTML =
            createRatingStars(
                product.rating
            );

    }


    /* Rating number */

    setText(
        "ratingNumber",
        product.rating
    );


    /* Reviews */

    setText(
        "reviewCount",
        product.reviews
    );


    /* Product image */

    const image =
        document.getElementById(
            "productImage"
        );


    if (image) {

        image.src =
            product.image;

        image.alt =
            product.name;


        image.onerror =
            function() {

                this.src =
                    "https://via.placeholder.com/600x600?text=" +
                    encodeURIComponent(
                        product.name
                    );

            };

    }


    /* Badge */

    const badge =
        document.getElementById(
            "productBadge"
        );


    if (badge) {

        if (product.badge) {

            badge.textContent =
                product.badge;

            badge.style.display =
                "inline-block";

        } else {

            badge.style.display =
                "none";

        }

    }


    /* Page title */

    document.title =
        product.name +
        " | ShopNova";


    /* Quantity */

    const quantity =
        document.getElementById(
            "quantity"
        );


    if (quantity) {

        quantity.value =
            1;

    }


    /* Wishlist */

    updateProductWishlistButton(
        product.id
    );


    /* Related products */

    loadRelatedProducts(
        product
    );

}


/* =========================================================
   SET TEXT HELPER
========================================================= */

function setText(
    elementId,
    value
) {

    const element =
        document.getElementById(
            elementId
        );


    if (element) {

        element.textContent =
            value;

    }

}


/* =========================================================
   SHOW PRODUCT NOT FOUND
========================================================= */

function showProductNotFound() {

    const container =
        document.getElementById(
            "productDetailsContainer"
        );


    if (!container) {

        return;

    }


    container.innerHTML = `

        <div
            class="col-12 text-center py-5"
        >

            <div
                class="mb-4"
                style="
                    width:90px;
                    height:90px;
                    margin:auto;
                    border-radius:50%;
                    background:#f3e8ff;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    color:#7c3aed;
                    font-size:36px;
                "
            >

                <i
                    class="bi bi-box-seam"
                ></i>

            </div>


            <h2>
                Product Not Found
            </h2>


            <p
                class="text-muted"
            >
                Sorry, the product you are looking for does not exist.
            </p>


            <a
                href="products.html"
                class="btn btn-primary"
            >

                <i
                    class="bi bi-arrow-left me-2"
                ></i>

                Back to Products

            </a>

        </div>

    `;

}


/* =========================================================
   GET CART
========================================================= */

function getProductCart() {

    return JSON.parse(
        localStorage.getItem(
            PRODUCT_CART_KEY
        )
    ) || [];

}


/* =========================================================
   SAVE CART
========================================================= */

function saveProductCart(
    cart
) {

    localStorage.setItem(
        PRODUCT_CART_KEY,
        JSON.stringify(cart)
    );

}


/* =========================================================
   ADD PRODUCT TO CART
========================================================= */

function addProductToCart() {

    const product =
        getSelectedProduct();


    if (!product) {

        return;

    }


    const quantity =
        getQuantity();


    let cart =
        getProductCart();


    const existingProduct =
        cart.find(
            item =>
            Number(item.id) ===
            Number(product.id)
        );


    if (existingProduct) {

        existingProduct.quantity =
            Number(
                existingProduct.quantity ||
                1
            ) + quantity;

    } else {

        cart.push({

            ...product,

            quantity: quantity

        });

    }


    saveProductCart(
        cart
    );


    updateProductCartCount();


    showProductToast(
        product.name +
        " added to cart!"
    );

}


/* =========================================================
   BUY NOW
========================================================= */

function buyNow() {

    const product =
        getSelectedProduct();


    if (!product) {

        return;

    }


    const quantity =
        getQuantity();


    let cart =
        getProductCart();


    const existingProduct =
        cart.find(
            item =>
            Number(item.id) ===
            Number(product.id)
        );


    if (existingProduct) {

        existingProduct.quantity =
            quantity;

    } else {

        cart.push({

            ...product,

            quantity: quantity

        });

    }


    saveProductCart(
        cart
    );


    window.location.href =
        "cart.html";

}


/* =========================================================
   GET QUANTITY
========================================================= */

function getQuantity() {

    const quantityInput =
        document.getElementById(
            "quantity"
        );


    if (!quantityInput) {

        return 1;

    }


    let quantity =
        parseInt(
            quantityInput.value
        );


    if (
        isNaN(quantity) ||
        quantity < 1
    ) {

        quantity =
            1;

    }


    if (quantity > 99) {

        quantity =
            99;

    }


    quantityInput.value =
        quantity;


    return quantity;

}


/* =========================================================
   INCREASE QUANTITY
========================================================= */

function increaseQuantity() {

    const input =
        document.getElementById(
            "quantity"
        );


    if (!input) {

        return;

    }


    let value =
        parseInt(
            input.value
        ) || 1;


    if (
        value < 99
    ) {

        value++;

    }


    input.value =
        value;


    updateProductTotal();

}


/* =========================================================
   DECREASE QUANTITY
========================================================= */

function decreaseQuantity() {

    const input =
        document.getElementById(
            "quantity"
        );


    if (!input) {

        return;

    }


    let value =
        parseInt(
            input.value
        ) || 1;


    if (
        value > 1
    ) {

        value--;

    }


    input.value =
        value;


    updateProductTotal();

}


/* =========================================================
   UPDATE PRODUCT TOTAL
========================================================= */

function updateProductTotal() {

    const product =
        getSelectedProduct();


    if (!product) {

        return;

    }


    const quantity =
        getQuantity();


    const total =
        product.price *
        quantity;


    const totalElement =
        document.getElementById(
            "productTotal"
        );


    if (totalElement) {

        totalElement.textContent =
            formatProductPrice(
                total
            );

    }

}


/* =========================================================
   WISHLIST
========================================================= */

function getProductWishlist() {

    return JSON.parse(
        localStorage.getItem(
            PRODUCT_WISHLIST_KEY
        )
    ) || [];

}


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveProductWishlist(
    wishlist
) {

    localStorage.setItem(
        PRODUCT_WISHLIST_KEY,
        JSON.stringify(
            wishlist
        )
    );

}


/* =========================================================
   TOGGLE WISHLIST
========================================================= */

function toggleProductWishlist() {

    const product =
        getSelectedProduct();


    if (!product) {

        return;

    }


    let wishlist =
        getProductWishlist();


    const index =
        wishlist.indexOf(
            product.id
        );


    if (index !== -1) {

        wishlist.splice(
            index,
            1
        );


        showProductToast(
            "Removed from wishlist."
        );

    } else {

        wishlist.push(
            product.id
        );


        showProductToast(
            "Added to wishlist!"
        );

    }


    saveProductWishlist(
        wishlist
    );


    updateProductWishlistButton(
        product.id
    );


    updateProductWishlistCount();

}


/* =========================================================
   UPDATE WISHLIST BUTTON
========================================================= */

function updateProductWishlistButton(
    productId
) {

    const button =
        document.getElementById(
            "wishlistButton"
        );


    if (!button) {

        return;

    }


    const icon =
        button.querySelector(
            "i"
        );


    const wishlist =
        getProductWishlist();


    const active =
        wishlist.includes(
            Number(productId)
        );


    if (active) {

        button.classList.add(
            "active"
        );


        button.setAttribute(
            "title",
            "Remove from Wishlist"
        );


        if (icon) {

            icon.className =
                "bi bi-heart-fill";

        }

    } else {

        button.classList.remove(
            "active"
        );


        button.setAttribute(
            "title",
            "Add to Wishlist"
        );


        if (icon) {

            icon.className =
                "bi bi-heart";

        }

    }

}


/* =========================================================
   CART COUNT
========================================================= */

function updateProductCartCount() {

    const cart =
        getProductCart();


    const count =
        cart.reduce(
            (
                total,
                item
            ) => {

                return total +
                    Number(
                        item.quantity ||
                        1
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
   WISHLIST COUNT
========================================================= */

function updateProductWishlistCount() {

    const wishlist =
        getProductWishlist();


    document
        .querySelectorAll(
            "#wishlistCount, [data-wishlist-count]"
        )
        .forEach(
            element => {

                element.textContent =
                    wishlist.length;

            }
        );

}


/* =========================================================
   RELATED PRODUCTS
========================================================= */

function loadRelatedProducts(
    currentProduct
) {

    const container =
        document.getElementById(
            "relatedProducts"
        );


    if (!container) {

        return;

    }


    if (
        typeof products ===
        "undefined"
    ) {

        return;

    }


    let related =
        products.filter(
            product =>

            product.id !==
            currentProduct.id &&

            product.category ===
            currentProduct.category

        );


    /* If same category has fewer
       products, add other products */

    if (
        related.length < 4
    ) {

        const others =
            products.filter(
                product =>

                product.id !==
                currentProduct.id &&

                !related.some(
                    item =>
                    item.id ===
                    product.id
                )

            );


        related = [
            ...related,
            ...others
        ];

    }


    related =
        related.slice(
            0,
            4
        );


    container.innerHTML =
        related.map(
            createRelatedProductCard
        ).join("");

}


/* =========================================================
   RELATED PRODUCT CARD
========================================================= */

function createRelatedProductCard(
    product
) {

    return `

        <div
            class="
                col-12
                col-sm-6
                col-lg-3
                mb-4
            "
        >

            <div
                class="product-card h-100"
            >

                <div
                    class="product-image-box"
                    onclick="
                        viewProductFromDetails(
                            ${product.id}
                        )
                    "
                    style="
                        cursor:pointer;
                        position:relative;
                    "
                >

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="product-image"
                        onerror="
                            this.src='https://via.placeholder.com/500x500?text=${encodeURIComponent(product.name)}'
                        "
                    >

                </div>


                <div
                    class="product-info"
                >

                    <small
                        class="text-muted"
                    >
                        ${product.category}
                    </small>


                    <h5
                        class="mt-1"
                        style="
                            cursor:pointer;
                            font-weight:700;
                        "
                        onclick="
                            viewProductFromDetails(
                                ${product.id}
                            )
                        "
                    >
                        ${product.name}
                    </h5>


                    <div
                        class="product-rating"
                    >

                        <span
                            class="stars"
                        >
                            ${createRatingStars(
                                product.rating
                            )}
                        </span>

                        <span>
                            ${product.rating}
                        </span>

                    </div>


                    <div
                        class="product-price"
                    >

                        <strong>
                            ${formatProductPrice(
                                product.price
                            )}
                        </strong>

                    </div>


                    <button
                        class="
                            btn
                            btn-primary
                            w-100
                            mt-2
                        "
                        onclick="
                            addRelatedProductToCart(
                                ${product.id}
                            )
                        "
                    >

                        <i
                            class="bi bi-cart-plus me-1"
                        ></i>

                        Add to Cart

                    </button>

                </div>

            </div>

        </div>

    `;

}


/* =========================================================
   VIEW RELATED PRODUCT
========================================================= */

function viewProductFromDetails(
    productId
) {

    window.location.href =
        "product-details.html?id=" +
        productId;

}


/* =========================================================
   ADD RELATED PRODUCT TO CART
========================================================= */

function addRelatedProductToCart(
    productId
) {

    if (
        typeof products ===
        "undefined"
    ) {

        return;

    }


    const product =
        products.find(
            item =>
            item.id ===
            productId
        );


    if (!product) {

        return;

    }


    let cart =
        getProductCart();


    const existing =
        cart.find(
            item =>
            item.id ===
            productId
        );


    if (existing) {

        existing.quantity =
            Number(
                existing.quantity ||
                1
            ) + 1;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }


    saveProductCart(
        cart
    );


    updateProductCartCount();


    showProductToast(
        product.name +
        " added to cart!"
    );

}


/* =========================================================
   TOAST MESSAGE
========================================================= */

function showProductToast(
    message
) {

    const toastMessage =
        document.getElementById(
            "toastMessage"
        );


    const toast =
        document.getElementById(
            "shopToast"
        );


    if (
        toastMessage &&
        toast &&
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

    alert(message);

}


/* =========================================================
   IMAGE THUMBNAIL SUPPORT
========================================================= */

function initializeImageThumbnails() {

    document
        .querySelectorAll(
            "[data-product-image]"
        )
        .forEach(
            thumbnail => {

                thumbnail.addEventListener(
                    "click",
                    function() {

                        const mainImage =
                            document.getElementById(
                                "productImage"
                            );


                        if (!mainImage) {

                            return;

                        }


                        mainImage.src =
                            this.dataset
                            .productImage;


                        document
                            .querySelectorAll(
                                "[data-product-image]"
                            )
                            .forEach(
                                item => {

                                    item.classList.remove(
                                        "active"
                                    );

                                }
                            );


                        this.classList.add(
                            "active"
                        );

                    }
                );

            }
        );

}


/* =========================================================
   QUANTITY INPUT VALIDATION
========================================================= */

function initializeQuantityInput() {

    const input =
        document.getElementById(
            "quantity"
        );


    if (!input) {

        return;

    }


    input.addEventListener(
        "input",
        function() {

            let value =
                parseInt(
                    this.value
                );


            if (
                isNaN(value) ||
                value < 1
            ) {

                value = 1;

            }


            if (
                value > 99
            ) {

                value = 99;

            }


            this.value =
                value;


            updateProductTotal();

        }
    );

}


/* =========================================================
   BREADCRUMB
========================================================= */

function updateBreadcrumb(
    product
) {

    setText(
        "breadcrumbCategory",
        product.category
    );


    setText(
        "breadcrumbProduct",
        product.name
    );

}


/* =========================================================
   INITIALIZE PAGE
========================================================= */

function initializeProductDetails() {

    loadProductDetails();

    initializeImageThumbnails();

    initializeQuantityInput();

    updateProductCartCount();

    updateProductWishlistCount();


    const product =
        getSelectedProduct();


    if (product) {

        updateBreadcrumb(
            product
        );

        updateProductTotal();

    }

}


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initializeProductDetails();

    }
);