/* =========================================================
   SHOPNOVA - PROFILE.JS
   Profile + Photo Upload / Avatar Management
========================================================= */

document.addEventListener("DOMContentLoaded", function() {

    /* =====================================================
       STORAGE KEYS
    ===================================================== */

    const PROFILE_KEY = "shopNovaProfile";
    const AVATAR_KEY = "shopNovaAvatar";


    /* =====================================================
       DEFAULT PROFILE
    ===================================================== */

    const defaultProfile = {
        name: "POOCHI",
        email: "ps3472288@gmail.com",
        phone: "9876543210",
        gender: "Male",
        dob: "2004-03-16",
        city: "TIRUVANNAMALAI",
        address: "290 no\nVedanathm Big street"
    };


    /* =====================================================
       LOAD PROFILE
    ===================================================== */

    let profile = getProfile();


    function getProfile() {

        try {

            const savedProfile =
                localStorage.getItem(PROFILE_KEY);

            if (savedProfile) {

                return {
                    ...defaultProfile,
                    ...JSON.parse(savedProfile)
                };

            }

        } catch (error) {

            console.error(
                "Unable to load profile:",
                error
            );

        }

        return {
            ...defaultProfile
        };

    }


    /* =====================================================
       SAVE PROFILE
    ===================================================== */

    function saveProfile() {

        try {

            localStorage.setItem(
                PROFILE_KEY,
                JSON.stringify(profile)
            );

            showMessage(
                "Profile saved successfully!",
                "success"
            );

        } catch (error) {

            console.error(
                "Unable to save profile:",
                error
            );

            showMessage(
                "Unable to save profile.",
                "danger"
            );

        }

    }


    /* =====================================================
       FIND PROFILE ELEMENTS
    ===================================================== */

    const nameInput =
        document.getElementById("fullName") ||
        document.getElementById("name");

    const emailInput =
        document.getElementById("email") ||
        document.getElementById("emailAddress");

    const phoneInput =
        document.getElementById("phone") ||
        document.getElementById("phoneNumber");

    const genderInput =
        document.getElementById("gender");

    const dobInput =
        document.getElementById("dob") ||
        document.getElementById("dateOfBirth");

    const cityInput =
        document.getElementById("city");

    const addressInput =
        document.getElementById("address");


    /* =====================================================
       FILL PROFILE FORM
    ===================================================== */

    function loadProfileIntoForm() {

        if (nameInput) {

            nameInput.value =
                profile.name || "";

        }

        if (emailInput) {

            emailInput.value =
                profile.email || "";

        }

        if (phoneInput) {

            phoneInput.value =
                profile.phone || "";

        }

        if (genderInput) {

            genderInput.value =
                profile.gender || "Male";

        }

        if (dobInput) {

            dobInput.value =
                profile.dob || "";

        }

        if (cityInput) {

            cityInput.value =
                profile.city || "";

        }

        if (addressInput) {

            addressInput.value =
                profile.address || "";

        }

    }


    /* =====================================================
       PROFILE FORM SAVE
    ===================================================== */

    const profileForm =
        document.getElementById("profileForm");

    if (profileForm) {

        profileForm.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                if (nameInput) {

                    profile.name =
                        nameInput.value.trim();

                }

                if (emailInput) {

                    profile.email =
                        emailInput.value.trim();

                }

                if (phoneInput) {

                    profile.phone =
                        phoneInput.value.trim();

                }

                if (genderInput) {

                    profile.gender =
                        genderInput.value;

                }

                if (dobInput) {

                    profile.dob =
                        dobInput.value;

                }

                if (cityInput) {

                    profile.city =
                        cityInput.value.trim();

                }

                if (addressInput) {

                    profile.address =
                        addressInput.value.trim();

                }


                saveProfile();

                updateProfileDisplay();

            }
        );

    }


    /* =====================================================
       CHANGE AVATAR BUTTON
    ===================================================== */

    const changeAvatarButton =
        document.getElementById("changeAvatar") ||
        document.querySelector(".change-avatar-btn") ||
        document.querySelector(
            'button[data-action="change-avatar"]'
        );


    /* =====================================================
       CREATE HIDDEN FILE INPUT
    ===================================================== */

    let avatarInput =
        document.getElementById("avatarInput");


    if (!avatarInput) {

        avatarInput =
            document.createElement("input");

        avatarInput.type = "file";

        avatarInput.id = "avatarInput";

        avatarInput.accept =
            "image/jpeg,image/png,image/webp";

        avatarInput.style.display =
            "none";

        document.body.appendChild(
            avatarInput
        );

    }


    /* =====================================================
       CHANGE AVATAR CLICK
    ===================================================== */

    if (changeAvatarButton) {

        changeAvatarButton.addEventListener(
            "click",
            function(event) {

                event.preventDefault();

                avatarInput.click();

            }
        );

    }


    /* =====================================================
       AVATAR FILE SELECT
    ===================================================== */

    avatarInput.addEventListener(
        "change",
        function() {

            const file =
                this.files[0];

            if (!file) {

                return;

            }


            /* ---------------------------------------------
               CHECK FILE TYPE
            --------------------------------------------- */

            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];


            if (!allowedTypes.includes(
                    file.type
                )) {

                showMessage(
                    "Please select a JPG, PNG or WEBP image.",
                    "danger"
                );

                avatarInput.value = "";

                return;

            }


            /* ---------------------------------------------
               CHECK FILE SIZE
               Maximum = 2 MB
            --------------------------------------------- */

            const maxSize =
                2 * 1024 * 1024;


            if (file.size > maxSize) {

                showMessage(
                    "Image size must be less than 2 MB.",
                    "danger"
                );

                avatarInput.value = "";

                return;

            }


            /* ---------------------------------------------
               READ IMAGE
            --------------------------------------------- */

            const reader =
                new FileReader();


            reader.onload = function(event) {

                const imageData =
                    event.target.result;


                try {

                    localStorage.setItem(
                        AVATAR_KEY,
                        imageData
                    );

                } catch (error) {

                    console.error(
                        "Avatar storage error:",
                        error
                    );

                    showMessage(
                        "Image is too large to save in browser storage.",
                        "danger"
                    );

                    return;

                }


                /* -----------------------------------------
                   UPDATE AVATAR
                ----------------------------------------- */

                updateAvatar(
                    imageData
                );


                showMessage(
                    "Profile photo updated successfully!",
                    "success"
                );


                /* Clear input so same image
                   can be selected again */

                avatarInput.value = "";

            };


            reader.onerror = function() {

                showMessage(
                    "Unable to read the selected image.",
                    "danger"
                );

            };


            reader.readAsDataURL(file);

        }
    );


    /* =====================================================
       UPDATE AVATAR
    ===================================================== */

    function updateAvatar(imageData) {

        if (!imageData) {

            return;

        }


        /* ---------------------------------------------
           Find all possible avatar elements
        --------------------------------------------- */

        const avatarElements =
            document.querySelectorAll(
                ".profile-avatar, " +
                ".avatar, " +
                "#profileAvatar, " +
                "#avatar, " +
                ".user-avatar"
            );


        avatarElements.forEach(
            function(avatar) {

                /* If avatar is an IMG */

                if (
                    avatar.tagName
                    .toLowerCase() === "img"
                ) {

                    avatar.src =
                        imageData;

                    avatar.classList.add(
                        "uploaded-avatar"
                    );

                    return;

                }


                /* If avatar is DIV */

                avatar.style.backgroundImage =
                    `url("${imageData}")`;

                avatar.style.backgroundSize =
                    "cover";

                avatar.style.backgroundPosition =
                    "center";

                avatar.style.backgroundRepeat =
                    "no-repeat";


                /* Hide initial letter */

                avatar.style.color =
                    "transparent";

                avatar.textContent = "";

            }
        );

    }


    /* =====================================================
       LOAD SAVED AVATAR
    ===================================================== */

    function loadSavedAvatar() {

        try {

            const savedAvatar =
                localStorage.getItem(
                    AVATAR_KEY
                );


            if (savedAvatar) {

                updateAvatar(
                    savedAvatar
                );

            }

        } catch (error) {

            console.error(
                "Unable to load avatar:",
                error
            );

        }

    }


    /* =====================================================
       UPDATE PROFILE DISPLAY
    ===================================================== */

    function updateProfileDisplay() {

        const displayNameElements =
            document.querySelectorAll(
                "#displayName, " +
                ".profile-name, " +
                ".user-name, " +
                ".sidebar-profile-name"
            );


        displayNameElements.forEach(
            function(element) {

                element.textContent =
                    profile.name || "User";

            }
        );


        const displayEmailElements =
            document.querySelectorAll(
                "#displayEmail, " +
                ".profile-email, " +
                ".user-email"
            );


        displayEmailElements.forEach(
            function(element) {

                element.textContent =
                    profile.email || "";

            }
        );

    }


    /* =====================================================
       SHOW MESSAGE
    ===================================================== */

    function showMessage(
        message,
        type = "success"
    ) {

        /* ---------------------------------------------
           Bootstrap alert container
        --------------------------------------------- */

        let alertContainer =
            document.getElementById(
                "profileMessage"
            );


        if (!alertContainer) {

            alertContainer =
                document.createElement(
                    "div"
                );

            alertContainer.id =
                "profileMessage";

            alertContainer.style.position =
                "fixed";

            alertContainer.style.top =
                "90px";

            alertContainer.style.right =
                "25px";

            alertContainer.style.zIndex =
                "9999";

            document.body.appendChild(
                alertContainer
            );

        }


        const alert =
            document.createElement(
                "div"
            );


        alert.className =
            `alert alert-${type} alert-dismissible fade show shadow`;


        alert.innerHTML = `

            <i class="bi ${
                type === "success"
                    ? "bi-check-circle-fill"
                    : "bi-exclamation-triangle-fill"
            } me-2"></i>

            ${message}

            <button
                type="button"
                class="btn-close"
                data-bs-dismiss="alert">
            </button>

        `;


        alertContainer.appendChild(
            alert
        );


        setTimeout(
            function() {

                if (alert) {

                    alert.remove();

                }

            },
            3500
        );

    }


    /* =====================================================
       LOGOUT
    ===================================================== */

    const logoutButtons =
        document.querySelectorAll(
            "#logoutBtn, " +
            ".logout-btn, " +
            '[data-action="logout"]'
        );


    logoutButtons.forEach(
        function(button) {

            button.addEventListener(
                "click",
                function(event) {

                    event.preventDefault();


                    const confirmLogout =
                        confirm(
                            "Are you sure you want to logout?"
                        );


                    if (!confirmLogout) {

                        return;

                    }


                    /* Remove login state */

                    localStorage.removeItem(
                        "shopNovaLoggedIn"
                    );

                    localStorage.removeItem(
                        "shopNovaUser"
                    );


                    window.location.href =
                        "login.html";

                }
            );

        }
    );


    /* =====================================================
       CART COUNT
    ===================================================== */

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
                function(
                    total,
                    item
                ) {

                    return total +
                        Number(
                            item.quantity || 1
                        );

                },
                0
            );


        const cartElements =
            document.querySelectorAll(
                "#cartCount, " +
                ".cart-count"
            );


        cartElements.forEach(
            function(element) {

                element.textContent =
                    count;

            }
        );

    }


    /* =====================================================
       WISHLIST COUNT
    ===================================================== */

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


        const wishlistElements =
            document.querySelectorAll(
                "#wishlistCount, " +
                ".wishlist-count"
            );


        wishlistElements.forEach(
            function(element) {

                element.textContent =
                    wishlist.length;

            }
        );

    }


    /* =====================================================
       INITIALIZE
    ===================================================== */

    loadProfileIntoForm();

    updateProfileDisplay();

    loadSavedAvatar();

    updateCartCount();

    updateWishlistCount();


    /* =====================================================
       LISTEN FOR STORAGE CHANGES
    ===================================================== */

    window.addEventListener(
        "storage",
        function() {

            profile =
                getProfile();

            loadProfileIntoForm();

            updateProfileDisplay();

            loadSavedAvatar();

            updateCartCount();

            updateWishlistCount();

        }
    );

});