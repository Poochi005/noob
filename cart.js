/* =========================================================
   SHOPNOVA - CART.JS
   Online E-Commerce Shopping Management System

   Technologies:
   HTML + CSS + JavaScript + Bootstrap

   Features:
   - Load cart
   - Product quantity
   - Remove products
   - Clear cart
   - Wishlist integration
   - Coupon
   - Subtotal
   - Discount
   - Delivery
   - Grand total
   - Checkout
   - LocalStorage
========================================================= */


/* =========================================================
   STORAGE KEYS
========================================================= */

const CART_STORAGE_KEY =
    "shopNovaCart";

const WISHLIST_STORAGE_KEY =
    "shopNovaWishlist";


/* =========================================================
   CART SETTINGS
========================================================= */

const FREE_DELIVERY_LIMIT =
    999;

const DELIVERY_CHARGE =
    49;


/* =========================================================
   GLOBAL VARIABLES
========================================================= */

let cartItems = [];

let appliedCoupon = null;

let couponDiscount = 0;


/* =========================================================
   AVAILABLE COUPONS
========================================================= */

const CART_COUPONS = {

    SAVE10: {
        type: "percentage",
        value: 10,
        minimum: 500
    },

    SAVE20: {
        type: "percentage",
        value: 20,
        minimum: 1000
    },

    FLAT100: {
        type: "flat",
        value: 100,
        minimum: 1500
    },

    WELCOME50: {
        type: "flat",
        value: 50,
        minimum: 500
    }

};


/* =========================================================
   GET CART FROM LOCAL STORAGE
========================================================= */

function getCartItems() {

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
            "Error reading cart:",
            error
        );

        return [];

    }

}


/* =========================================================
   SAVE CART
========================================================= */

function saveCartItems(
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
   LOAD CART
========================================================= */

function loadCart() {

    cartItems =
        getCartItems();


    /*
       Clean invalid products
    */

    cartItems =
        cartItems.filter(
            item =>

            item &&
            item.id !== undefined &&
            item.price !== undefined

        );


    saveCartItems(
        cartItems
    );


    renderCart();

    updateCartCount();

    updateCartSummary();

}


/* =========================================================
   RENDER CART
========================================================= */

function renderCart() {

    const container =
        document.getElementById(
            "cartContainer"
        );


    if (!container) {

        console.warn(
            "cartContainer not found."
        );

        return;

    }


    if (
        cartItems.length === 0
    ) {

        renderEmptyCart(
            container
        );

        updateCartSummary();

        return;

    }


    container.innerHTML =
        cartItems
        .map(
            (
                item,
                index
            ) =>
            createCartItem(
                item,
                index
            )
        )
        .join("");

}


/* =========================================================
   CREATE CART ITEM
========================================================= */

function createCartItem(
    item,
    index
) {

    const quantity =
        Number(
            item.quantity || 1
        );


    const price =
        Number(
            item.price || 0
        );


    const oldPrice =
        Number(
            item.oldPrice || 0
        );


    const itemTotal =
        price *
        quantity;


    const discount =
        oldPrice > price ?
        (
            oldPrice -
            price
        ) *
        quantity :
        0;


    return `

        <div
            class="
                cart-item
                card
                border-0
                shadow-sm
                mb-3
            "
            data-cart-index="${index}"
            style="
                border-radius:18px;
                overflow:hidden;
            "
        >

            <div
                class="
                    card-body
                    p-3
                    p-md-4
                "
            >

                <div
                    class="
                        row
                        align-items-center
                        g-3
                    "
                >

                    <!-- PRODUCT IMAGE -->

                    <div
                        class="
                            col-4
                            col-md-2
                        "
                    >

                        <div
                            class="
                                bg-light
                                rounded-4
                                d-flex
                                align-items-center
                                justify-content-center
                            "
                            style="
                                height:130px;
                            "
                        >

                            <img
                                src="${item.image}"
                                alt="${escapeCartHTML(item.name)}"
                                class="img-fluid"
                                style="
                                    width:100%;
                                    height:120px;
                                    object-fit:contain;
                                    padding:10px;
                                "
                                onerror="
                                    this.src='https://via.placeholder.com/300x300?text=Product'
                                "
                            >

                        </div>

                    </div>


                    <!-- PRODUCT DETAILS -->

                    <div
                        class="
                            col-8
                            col-md-4
                        "
                    >

                        <small
                            class="
                                text-muted
                                text-uppercase
                                fw-semibold
                            "
                        >
                            ${escapeCartHTML(
                                item.category ||
                                "Product"
                            )}
                        </small>


                        <h5
                            class="
                                fw-bold
                                mt-1
                                mb-2
                            "
                            style="
                                cursor:pointer;
                            "
                            onclick="
                                viewCartProduct(
                                    ${item.id}
                                )
                            "
                        >
                            ${escapeCartHTML(
                                item.name
                            )}
                        </h5>


                        <div
                            class="
                                text-warning
                                mb-2
                            "
                        >
                            ${createCartStars(
                                item.rating || 0
                            )}
                        </div>


                        <div>

                            <span
                                class="
                                    fw-bold
                                    text-primary
                                    fs-5
                                "
                            >
                                ${formatCartPrice(
                                    price
                                )}
                            </span>


                            ${
                                oldPrice > price
                                ?
                                `
                                <del
                                    class="
                                        text-muted
                                        ms-2
                                    "
                                >
                                    ${formatCartPrice(
                                        oldPrice
                                    )}
                                </del>
                                `
                                :
                                ""
                            }

                        </div>


                        ${
                            discount > 0
                            ?
                            `
                            <small
                                class="text-success"
                            >
                                You save
                                ${formatCartPrice(
                                    discount
                                )}
                            </small>
                            `
                            :
                            ""
                        }

                    </div>


                    <!-- QUANTITY -->

                    <div
                        class="
                            col-6
                            col-md-3
                        "
                    >

                        <label
                            class="
                                d-block
                                text-muted
                                small
                                mb-2
                            "
                        >
                            Quantity
                        </label>


                        <div
                            class="
                                input-group
                                quantity-group
                            "
                            style="
                                max-width:150px;
                            "
                        >

                            <button
                                type="button"
                                class="
                                    btn
                                    btn-outline-secondary
                                "
                                onclick="
                                    decreaseCartQuantity(
                                        ${index}
                                    )
                                "
                            >
                                −
                            </button>


                            <input
                                type="number"
                                class="
                                    form-control
                                    text-center
                                "
                                value="${quantity}"
                                min="1"
                                max="99"
                                onchange="
                                    changeCartQuantity(
                                        ${index},
                                        this.value
                                    )
                                "
                            >


                            <button
                                type="button"
                                class="
                                    btn
                                    btn-outline-secondary
                                "
                                onclick="
                                    increaseCartQuantity(
                                        ${index}
                                    )
                                "
                            >
                                +
                            </button>

                        </div>

                    </div>


                    <!-- TOTAL + ACTION -->

                    <div
                        class="
                            col-6
                            col-md-3
                            text-md-end
                        "
                    >

                        <small
                            class="text-muted"
                        >
                            Item Total
                        </small>


                        <h5
                            class="
                                fw-bold
                                text-dark
                                mt-1
                            "
                        >
                            ${formatCartPrice(
                                itemTotal
                            )}
                        </h5>


                        <button
                            type="button"
                            class="
                                btn
                                btn-sm
                                btn-outline-danger
                                mt-2
                            "
                            onclick="
                                removeCartItem(
                                    ${index}
                                )
                            "
                        >

                            <i
                                class="
                                    bi
                                    bi-trash3
                                    me-1
                                "
                            ></i>

                            Remove

                        </button>


                        <button
                            type="button"
                            class="
                                btn
                                btn-sm
                                btn-outline-secondary
                                mt-2
                            "
                            onclick="
                                moveCartItemToWishlist(
                                    ${index}
                                )
                            "
                        >

                            <i
                                class="
                                    bi
                                    bi-heart
                                    me-1
                                "
                            ></i>

                            Wishlist

                        </button>

                    </div>

                </div>

            </div>

        </div>

    `;

}


/* =========================================================
   EMPTY CART
========================================================= */

function renderEmptyCart(
    container
) {

    container.innerHTML = `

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
                    width:120px;
                    height:120px;
                    border-radius:50%;
                    background:#f3f6ff;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    font-size:52px;
                    color:#0d6efd;
                "
            >

                <i
                    class="
                        bi
                        bi-cart-x
                    "
                ></i>

            </div>


            <h2
                class="fw-bold"
            >
                Your Cart is Empty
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
                Looks like you haven't added
                anything to your cart yet.
                Start shopping and find something
                you love!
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
                        bi-bag
                        me-2
                    "
                ></i>

                Continue Shopping

            </a>

        </div>

    `;

}


/* =========================================================
   INCREASE QUANTITY
========================================================= */

function increaseCartQuantity(
    index
) {

    if (
        !cartItems[index]
    ) {

        return;

    }


    let quantity =
        Number(
            cartItems[index].quantity || 1
        );


    if (
        quantity < 99
    ) {

        quantity++;

    }


    cartItems[index].quantity =
        quantity;


    saveCartItems(
        cartItems
    );


    renderCart();

    updateCartCount();

    updateCartSummary();

}


/* =========================================================
   DECREASE QUANTITY
========================================================= */

function decreaseCartQuantity(
    index
) {

    if (
        !cartItems[index]
    ) {

        return;

    }


    let quantity =
        Number(
            cartItems[index].quantity || 1
        );


    if (
        quantity > 1
    ) {

        quantity--;

        cartItems[index].quantity =
            quantity;

    } else {

        removeCartItem(
            index
        );

        return;

    }


    saveCartItems(
        cartItems
    );


    renderCart();

    updateCartCount();

    updateCartSummary();

}


/* =========================================================
   CHANGE QUANTITY
========================================================= */

function changeCartQuantity(
    index,
    value
) {

    if (
        !cartItems[index]
    ) {

        return;

    }


    let quantity =
        parseInt(
            value
        );


    if (
        isNaN(quantity) ||
        quantity < 1
    ) {

        quantity = 1;

    }


    if (
        quantity > 99
    ) {

        quantity = 99;

    }


    cartItems[index].quantity =
        quantity;


    saveCartItems(
        cartItems
    );


    renderCart();

    updateCartCount();

    updateCartSummary();

}


/* =========================================================
   REMOVE CART ITEM
========================================================= */

function removeCartItem(
    index
) {

    if (
        !cartItems[index]
    ) {

        return;

    }


    const product =
        cartItems[index];


    const confirmed =
        confirm(
            `Remove "${product.name}" from your cart?`
        );


    if (!confirmed) {

        return;

    }


    cartItems.splice(
        index,
        1
    );


    saveCartItems(
        cartItems
    );


    renderCart();

    updateCartCount();

    updateCartSummary();


    showCartToast(
        product.name +
        " removed from cart."
    );

}


/* =========================================================
   CLEAR CART
========================================================= */

function clearCart() {

    if (
        cartItems.length === 0
    ) {

        showCartToast(
            "Your cart is already empty."
        );

        return;

    }


    const confirmed =
        confirm(
            "Are you sure you want to remove all products from your cart?"
        );


    if (!confirmed) {

        return;

    }


    cartItems =
        [];


    saveCartItems(
        cartItems
    );


    appliedCoupon =
        null;

    couponDiscount =
        0;


    const couponInput =
        document.getElementById(
            "couponCode"
        );


    if (couponInput) {

        couponInput.value =
            "";

    }


    renderCart();

    updateCartCount();

    updateCartSummary();


    showCartToast(
        "Cart cleared successfully."
    );

}


/* =========================================================
   MOVE CART ITEM TO WISHLIST
========================================================= */

function moveCartItemToWishlist(
    index
) {

    if (
        !cartItems[index]
    ) {

        return;

    }


    const product =
        cartItems[index];


    let wishlist =
        getCartWishlist();


    const productId =
        Number(
            product.id
        );


    if (
        !wishlist.includes(
            productId
        )
    ) {

        wishlist.push(
            productId
        );

    }


    saveCartWishlist(
        wishlist
    );


    cartItems.splice(
        index,
        1
    );


    saveCartItems(
        cartItems
    );


    renderCart();

    updateCartCount();

    updateCartSummary();


    showCartToast(
        product.name +
        " moved to wishlist."
    );

}


/* =========================================================
   GET WISHLIST
========================================================= */

function getCartWishlist() {

    try {

        const wishlist =
            JSON.parse(
                localStorage.getItem(
                    WISHLIST_STORAGE_KEY
                )
            );


        if (
            !Array.isArray(wishlist)
        ) {

            return [];

        }


        return wishlist.map(
            id => Number(id)
        );

    }

    catch (error) {

        return [];

    }

}


/* =========================================================
   SAVE WISHLIST
========================================================= */

function saveCartWishlist(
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
   ADD PRODUCT TO CART
========================================================= */

function addToCart(
    product
) {

    if (!product) {

        return;

    }


    const existing =
        cartItems.find(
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

        cartItems.push({

            ...product,

            quantity: 1

        });

    }


    saveCartItems(
        cartItems
    );


    renderCart();

    updateCartCount();

    updateCartSummary();


    showCartToast(
        product.name +
        " added to cart!"
    );

}


/* =========================================================
   CART SUMMARY
========================================================= */

function updateCartSummary() {

    const summary =
        calculateCartSummary();


    /* Subtotal */

    setCartText(
        "cartSubtotal",
        formatCartPrice(
            summary.subtotal
        )
    );


    /* Product discount */

    setCartText(
        "cartDiscount",
        summary.discount > 0
        ?
        "- " +
        formatCartPrice(
            summary.discount
        )
        :
        formatCartPrice(0)
    );


    /* Delivery */

    const deliveryElement =
        document.getElementById(
            "cartDelivery"
        );


    if (deliveryElement) {

        if (
            summary.delivery === 0
        ) {

            deliveryElement.innerHTML =
                '<span class="text-success fw-semibold">FREE</span>';

        } else {

            deliveryElement.textContent =
                formatCartPrice(
                    summary.delivery
                );

        }

    }


    /* Coupon */

    setCartText(
        "couponDiscount",
        couponDiscount > 0
        ?
        "- " +
        formatCartPrice(
            couponDiscount
        )
        :
        formatCartPrice(0)
    );


    /* Grand total */

    setCartText(
        "cartTotal",
        formatCartPrice(
            summary.total
        )
    );


    setCartText(
        "grandTotal",
        formatCartPrice(
            summary.total
        )
    );


    /* Item count */

    setCartText(
        "cartItemCount",
        summary.itemCount
    );


    /* Savings */

    setCartText(
        "cartSavings",
        formatCartPrice(
            summary.discount +
            couponDiscount
        )
    );


    /* Free delivery message */

    const freeDeliveryMessage =
        document.getElementById(
            "freeDeliveryMessage"
        );


    if (
        freeDeliveryMessage
    ) {

        if (
            summary.subtotal >=
            FREE_DELIVERY_LIMIT
        ) {

            freeDeliveryMessage.innerHTML = `

                <i
                    class="
                        bi
                        bi-truck
                        me-2
                    "
                ></i>

                You have unlocked
                <strong>FREE DELIVERY!</strong>

            `;

        } else {

            const remaining =
                FREE_DELIVERY_LIMIT -
                summary.subtotal;


            freeDeliveryMessage.innerHTML = `

                <i
                    class="
                        bi
                        bi-truck
                        me-2
                    "
                ></i>

                Add
                <strong>
                    ${formatCartPrice(
                        remaining
                    )}
                </strong>
                more to get
                <strong>
                    FREE DELIVERY
                </strong>

            `;

        }

    }

}


/* =========================================================
   CALCULATE CART SUMMARY
========================================================= */

function calculateCartSummary() {

    let subtotal =
        0;


    let originalTotal =
        0;


    let itemCount =
        0;


    cartItems.forEach(
        item => {

            const price =
                Number(
                    item.price || 0
                );


            const oldPrice =
                Number(
                    item.oldPrice ||
                    price
                );


            const quantity =
                Number(
                    item.quantity || 1
                );


            subtotal +=
                price *
                quantity;


            originalTotal +=
                Math.max(
                    oldPrice,
                    price
                ) *
                quantity;


            itemCount +=
                quantity;

        }
    );


    const discount =
        Math.max(
            0,
            originalTotal -
            subtotal
        );


    const delivery =
        subtotal === 0
        ?
        0
        :
        subtotal >=
        FREE_DELIVERY_LIMIT
        ?
        0
        :
        DELIVERY_CHARGE;


    /*
       Coupon discount is recalculated
       after subtotal.
    */

    if (
        appliedCoupon
    ) {

        couponDiscount =
            calculateCouponDiscount(
                subtotal,
                appliedCoupon
            );

    } else {

        couponDiscount =
            0;

    }


    let total =
        subtotal +
        delivery -
        couponDiscount;


    if (
        total < 0
    ) {

        total = 0;

    }


    return {

        subtotal:
            subtotal,

        originalTotal:
            originalTotal,

        discount:
            discount,

        delivery:
            delivery,

        couponDiscount:
            couponDiscount,

        total:
            total,

        itemCount:
            itemCount

    };

}


/* =========================================================
   APPLY COUPON
========================================================= */

function applyCoupon() {

    const input =
        document.getElementById(
            "couponCode"
        );


    if (!input) {

        return;

    }


    const code =
        input.value
            .trim()
            .toUpperCase();


    if (!code) {

        showCartToast(
            "Please enter a coupon code."
        );

        return;

    }


    const coupon =
        CART_COUPONS[code];


    if (!coupon) {

        appliedCoupon =
            null;

        couponDiscount =
            0;


        updateCartSummary();


        showCartToast(
            "Invalid coupon code."
        );

        return;

    }


    const summary =
        calculateCartSummaryWithoutCoupon();


    if (
        summary.subtotal <
        coupon.minimum
    ) {

        showCartToast(
            `Minimum order value for ${code} is ${formatCartPrice(coupon.minimum)}.`
        );

        return;

    }


    appliedCoupon = {

        code:
            code,

        ...coupon

    };


    couponDiscount =
        calculateCouponDiscount(
            summary.subtotal,
            appliedCoupon
        );


    updateCartSummary();


    const couponMessage =
        document.getElementById(
            "couponMessage"
        );


    if (couponMessage) {

        couponMessage.innerHTML = `

            <span
                class="text-success"
            >

                <i
                    class="
                        bi
                        bi-check-circle-fill
                        me-1
                    "
                ></i>

                Coupon
                <strong>
                    ${code}
                </strong>
                applied successfully!

            </span>

        `;

    }


    showCartToast(
        `${code} applied successfully!`
    );

}


/* =========================================================
   CALCULATE COUPON DISCOUNT
========================================================= */

function calculateCouponDiscount(
    subtotal,
    coupon
) {

    if (
        !coupon ||
        subtotal <
        coupon.minimum
    ) {

        return 0;

    }


    let discount =
        0;


    if (
        coupon.type ===
        "percentage"
    ) {

        discount =
            subtotal *
            (
                coupon.value /
                100
            );

    }


    if (
        coupon.type ===
        "flat"
    ) {

        discount =
            coupon.value;

    }


    /*
       Discount cannot exceed subtotal.
    */

    discount =
        Math.min(
            discount,
            subtotal
        );


    return Math.round(
        discount
    );

}


/* =========================================================
   SUMMARY WITHOUT COUPON
========================================================= */

function calculateCartSummaryWithoutCoupon() {

    let subtotal =
        0;


    let itemCount =
        0;


    cartItems.forEach(
        item => {

            subtotal +=
                Number(
                    item.price || 0
                ) *
                Number(
                    item.quantity || 1
                );


            itemCount +=
                Number(
                    item.quantity || 1
                );

        }
    );


    return {

        subtotal:
            subtotal,

        itemCount:
            itemCount

    };

}


/* =========================================================
   REMOVE COUPON
========================================================= */

function removeCoupon() {

    appliedCoupon =
        null;

    couponDiscount =
        0;


    const input =
        document.getElementById(
            "couponCode"
        );


    if (input) {

        input.value =
            "";

    }


    const message =
        document.getElementById(
            "couponMessage"
        );


    if (message) {

        message.innerHTML =
            "";

    }


    updateCartSummary();


    showCartToast(
        "Coupon removed."
    );

}


/* =========================================================
   UPDATE CART COUNT
========================================================= */

function updateCartCount() {

    const count =
        cartItems.reduce(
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
   CHECKOUT
========================================================= */

function checkout() {

    if (
        cartItems.length === 0
    ) {

        showCartToast(
            "Your cart is empty."
        );

        return;

    }


    const user =
        getLoggedInCartUser();


    if (!user) {

        const goLogin =
            confirm(
                "Please login before checkout. Go to login page?"
            );


        if (goLogin) {

            window.location.href =
                "login.html";

        }


        return;

    }


    const summary =
        calculateCartSummary();


    /*
       Save checkout data
    */

    const checkoutData = {

        items:
            cartItems,

        subtotal:
            summary.subtotal,

        discount:
            summary.discount,

        delivery:
            summary.delivery,

        coupon:
            appliedCoupon,

        couponDiscount:
            couponDiscount,

        total:
            summary.total,

        createdAt:
            new Date().toISOString()

    };


    localStorage.setItem(
        "shopNovaCheckout",
        JSON.stringify(
            checkoutData
        )
    );


    /*
       If checkout.html exists,
       open it.

       Otherwise display a message.
    */

    window.location.href =
        "checkout.html";

}


/* =========================================================
   GET LOGGED-IN USER
========================================================= */

function getLoggedInCartUser() {

    try {

        const loggedIn =
            localStorage.getItem(
                "shopNovaLoggedIn"
            );


        if (
            loggedIn !==
            "true"
        ) {

            return null;

        }


        return JSON.parse(
            localStorage.getItem(
                "shopNovaCurrentUser"
            )
        );

    }

    catch (error) {

        return null;

    }

}


/* =========================================================
   CONTINUE SHOPPING
========================================================= */

function continueShopping() {

    window.location.href =
        "products.html";

}


/* =========================================================
   VIEW PRODUCT
========================================================= */

function viewCartProduct(
    productId
) {

    /*
       If products.js is available,
       save selected product.
    */

    if (
        typeof products !==
        "undefined"
    ) {

        const product =
            products.find(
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

    }


    window.location.href =
        "product-details.html?id=" +
        productId;

}


/* =========================================================
   FORMAT PRICE
========================================================= */

function formatCartPrice(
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
   SET TEXT
========================================================= */

function setCartText(
    id,
    value
) {

    const element =
        document.getElementById(
            id
        );


    if (element) {

        element.textContent =
            value;

    }

}


/* =========================================================
   CREATE STARS
========================================================= */

function createCartStars(
    rating
) {

    rating =
        Number(
            rating || 0
        );


    let stars =
        "";


    const fullStars =
        Math.floor(
            rating
        );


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
   ESCAPE HTML
========================================================= */

function escapeCartHTML(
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
   TOAST MESSAGE
========================================================= */

function showCartToast(
    message
) {

    const toast =
        document.getElementById(
            "cartToast"
        );


    const toastMessage =
        document.getElementById(
            "cartToastMessage"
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


    console.log(
        message
    );

}


/* =========================================================
   INITIALIZE CART BUTTONS
========================================================= */

function initializeCartButtons() {

    /*
       Coupon button
    */

    const couponButton =
        document.getElementById(
            "applyCouponButton"
        );


    if (couponButton) {

        couponButton.addEventListener(
            "click",
            applyCoupon
        );

    }


    /*
       Coupon enter key
    */

    const couponInput =
        document.getElementById(
            "couponCode"
        );


    if (couponInput) {

        couponInput.addEventListener(
            "keydown",
            function(event) {

                if (
                    event.key ===
                    "Enter"
                ) {

                    event.preventDefault();

                    applyCoupon();

                }

            }
        );

    }

}


/* =========================================================
   INITIALIZE CART
========================================================= */

function initializeCart() {

    loadCart();

    initializeCartButtons();

}


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initializeCart();

    }
);