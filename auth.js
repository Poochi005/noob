/* =========================================================
   SHOPNOVA - AUTH.JS
   Authentication for HTML + CSS + JavaScript + Bootstrap
   Frontend Only - LocalStorage
========================================================= */


/* =========================================================
   STORAGE KEYS
========================================================= */

const USERS_KEY = "shopNovaUsers";

const CURRENT_USER_KEY = "shopNovaCurrentUser";

const LOGIN_KEY = "shopNovaLoggedIn";


/* =========================================================
   GET ALL USERS
========================================================= */

function getUsers() {

    return JSON.parse(
        localStorage.getItem(USERS_KEY)
    ) || [];

}


/* =========================================================
   SAVE USERS
========================================================= */

function saveUsers(users) {

    localStorage.setItem(
        USERS_KEY,
        JSON.stringify(users)
    );

}


/* =========================================================
   GET CURRENT USER
========================================================= */

function getCurrentUser() {

    return JSON.parse(
        localStorage.getItem(
            CURRENT_USER_KEY
        )
    ) || null;

}


/* =========================================================
   SAVE CURRENT USER
========================================================= */

function saveCurrentUser(user) {

    localStorage.setItem(
        CURRENT_USER_KEY,
        JSON.stringify(user)
    );

}


/* =========================================================
   CHECK LOGIN STATUS
========================================================= */

function isLoggedIn() {

    return (
        localStorage.getItem(
            LOGIN_KEY
        ) === "true"
    );

}


/* =========================================================
   REGISTER USER
========================================================= */

function registerUser(event) {

    event.preventDefault();


    const name =
        document.getElementById(
            "name"
        ) ? .value.trim();


    const email =
        document.getElementById(
            "email"
        ) ? .value.trim()
        .toLowerCase();


    const phone =
        document.getElementById(
            "phone"
        ) ? .value.trim();


    const password =
        document.getElementById(
            "password"
        ) ? .value;


    const confirmPassword =
        document.getElementById(
            "confirmPassword"
        ) ? .value;


    /* =====================================================
       VALIDATION
    ===================================================== */

    if (!name) {

        showAuthMessage(
            "Please enter your full name.",
            "danger"
        );

        return;

    }


    if (name.length < 3) {

        showAuthMessage(
            "Name must contain at least 3 characters.",
            "danger"
        );

        return;

    }


    if (!email) {

        showAuthMessage(
            "Please enter your email address.",
            "danger"
        );

        return;

    }


    if (!isValidEmail(email)) {

        showAuthMessage(
            "Please enter a valid email address.",
            "danger"
        );

        return;

    }


    if (phone && !isValidPhone(phone)) {

        showAuthMessage(
            "Please enter a valid phone number.",
            "danger"
        );

        return;

    }


    if (!password) {

        showAuthMessage(
            "Please create a password.",
            "danger"
        );

        return;

    }


    if (password.length < 6) {

        showAuthMessage(
            "Password must contain at least 6 characters.",
            "danger"
        );

        return;

    }


    if (
        password !==
        confirmPassword
    ) {

        showAuthMessage(
            "Passwords do not match.",
            "danger"
        );

        return;

    }


    /* =====================================================
       CHECK EXISTING USER
    ===================================================== */

    const users =
        getUsers();


    const existingUser =
        users.find(
            user =>
            user.email ===
            email
        );


    if (existingUser) {

        showAuthMessage(
            "An account with this email already exists.",
            "warning"
        );

        return;

    }


    /* =====================================================
       CREATE USER
    ===================================================== */

    const newUser = {

        id: Date.now(),

        name: name,

        email: email,

        phone: phone || "",

        password: password,

        gender: "",

        dob: "",

        city: "",

        address: "",

        avatar: getInitials(name),

        createdAt: new Date().toISOString()

    };


    users.push(
        newUser
    );


    saveUsers(
        users
    );


    /* =====================================================
       SUCCESS
    ===================================================== */

    showAuthMessage(
        "Registration successful! Redirecting to login...",
        "success"
    );


    const registerForm =
        document.getElementById(
            "registerForm"
        );


    if (registerForm) {

        registerForm.reset();

    }


    setTimeout(
        function() {

            window.location.href =
                "login.html";

        },
        1200
    );

}


/* =========================================================
   LOGIN USER
========================================================= */

function loginUser(event) {

    event.preventDefault();


    const email =
        document.getElementById(
            "email"
        ) ? .value.trim()
        .toLowerCase();


    const password =
        document.getElementById(
            "password"
        ) ? .value;


    /* =====================================================
       VALIDATION
    ===================================================== */

    if (!email) {

        showAuthMessage(
            "Please enter your email.",
            "danger"
        );

        return;

    }


    if (!isValidEmail(email)) {

        showAuthMessage(
            "Please enter a valid email.",
            "danger"
        );

        return;

    }


    if (!password) {

        showAuthMessage(
            "Please enter your password.",
            "danger"
        );

        return;

    }


    /* =====================================================
       FIND USER
    ===================================================== */

    const users =
        getUsers();


    const user =
        users.find(
            item =>
            item.email ===
            email
        );


    if (!user) {

        showAuthMessage(
            "No account found with this email. Please register first.",
            "danger"
        );

        return;

    }


    /* =====================================================
       CHECK PASSWORD
    ===================================================== */

    if (
        user.password !==
        password
    ) {

        showAuthMessage(
            "Incorrect password. Please try again.",
            "danger"
        );

        return;

    }


    /* =====================================================
       LOGIN SUCCESS
    ===================================================== */

    const safeUser = {

        id: user.id,

        name: user.name,

        email: user.email,

        phone: user.phone || "",

        gender: user.gender || "",

        dob: user.dob || "",

        city: user.city || "",

        address: user.address || "",

        avatar: user.avatar ||
            getInitials(
                user.name
            )

    };


    saveCurrentUser(
        safeUser
    );


    localStorage.setItem(
        LOGIN_KEY,
        "true"
    );


    /* =====================================================
       ALSO SAVE PROFILE
    ===================================================== */

    localStorage.setItem(
        "shopNovaProfile",
        JSON.stringify(
            safeUser
        )
    );


    showAuthMessage(
        "Login successful! Welcome to ShopNova.",
        "success"
    );


    setTimeout(
        function() {

            window.location.href =
                "index.html";

        },
        1000
    );

}


/* =========================================================
   LOGOUT
========================================================= */

function logoutUser() {

    localStorage.removeItem(
        CURRENT_USER_KEY
    );


    localStorage.removeItem(
        LOGIN_KEY
    );


    showAuthMessage(
        "You have been logged out.",
        "success"
    );


    setTimeout(
        function() {

            window.location.href =
                "login.html";

        },
        700
    );

}


/* =========================================================
   LOGOUT WITHOUT MESSAGE
========================================================= */

function logout() {

    localStorage.removeItem(
        CURRENT_USER_KEY
    );


    localStorage.removeItem(
        LOGIN_KEY
    );


    window.location.href =
        "login.html";

}


/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    return emailPattern.test(
        email
    );

}


/* =========================================================
   PHONE VALIDATION
========================================================= */

function isValidPhone(phone) {

    const cleanedPhone =
        phone.replace(
            /[\s()-]/g,
            ""
        );


    const phonePattern =
        /^\+?[0-9]{10,13}$/;


    return phonePattern.test(
        cleanedPhone
    );

}


/* =========================================================
   GET INITIALS
========================================================= */

function getInitials(name) {

    if (!name) {

        return "U";

    }


    const words =
        name
        .trim()
        .split(/\s+/);


    if (
        words.length >= 2
    ) {

        return (
            words[0].charAt(0) +
            words[1].charAt(0)
        ).toUpperCase();

    }


    return name
        .charAt(0)
        .toUpperCase();

}


/* =========================================================
   SHOW / HIDE PASSWORD
========================================================= */

function togglePassword(
    inputId,
    iconElement
) {

    const input =
        document.getElementById(
            inputId
        );


    if (!input) {

        return;

    }


    if (
        input.type ===
        "password"
    ) {

        input.type =
            "text";


        if (iconElement) {

            iconElement.classList.remove(
                "bi-eye"
            );

            iconElement.classList.add(
                "bi-eye-slash"
            );

        }

    } else {

        input.type =
            "password";


        if (iconElement) {

            iconElement.classList.remove(
                "bi-eye-slash"
            );

            iconElement.classList.add(
                "bi-eye"
            );

        }

    }

}


/* =========================================================
   PASSWORD STRENGTH
========================================================= */

function checkPasswordStrength(
    password
) {

    const strengthBar =
        document.getElementById(
            "passwordStrength"
        );


    const strengthText =
        document.getElementById(
            "passwordStrengthText"
        );


    if (!strengthBar) {

        return;

    }


    let strength =
        0;


    if (
        password.length >= 6
    ) {

        strength++;

    }


    if (
        /[A-Z]/.test(
            password
        )
    ) {

        strength++;

    }


    if (
        /[0-9]/.test(
            password
        )
    ) {

        strength++;

    }


    if (
        /[^A-Za-z0-9]/.test(
            password
        )
    ) {

        strength++;

    }


    const widths = [
        "0%",
        "25%",
        "50%",
        "75%",
        "100%"
    ];


    strengthBar.style.width =
        widths[strength];


    if (strengthText) {


        if (strength === 0) {

            strengthText.textContent =
                "";

        } else if (
            strength === 1
        ) {

            strengthText.textContent =
                "Weak password";

        } else if (
            strength === 2
        ) {

            strengthText.textContent =
                "Fair password";

        } else if (
            strength === 3
        ) {

            strengthText.textContent =
                "Good password";

        } else {

            strengthText.textContent =
                "Strong password";

        }

    }

}


/* =========================================================
   CONFIRM PASSWORD CHECK
========================================================= */

function checkConfirmPassword() {

    const password =
        document.getElementById(
            "password"
        );


    const confirmPassword =
        document.getElementById(
            "confirmPassword"
        );


    const message =
        document.getElementById(
            "confirmPasswordMessage"
        );


    if (!password ||
        !confirmPassword
    ) {

        return;

    }


    if (!confirmPassword.value) {

        if (message) {

            message.textContent =
                "";

        }

        return;

    }


    if (
        password.value ===
        confirmPassword.value
    ) {

        confirmPassword.classList.remove(
            "is-invalid"
        );

        confirmPassword.classList.add(
            "is-valid"
        );


        if (message) {

            message.textContent =
                "Passwords match.";

            message.className =
                "text-success small";

        }

    } else {

        confirmPassword.classList.remove(
            "is-valid"
        );

        confirmPassword.classList.add(
            "is-invalid"
        );


        if (message) {

            message.textContent =
                "Passwords do not match.";

            message.className =
                "text-danger small";

        }

    }

}


/* =========================================================
   SHOW AUTH MESSAGE
========================================================= */

function showAuthMessage(
    message,
    type = "info"
) {

    let messageBox =
        document.getElementById(
            "authMessage"
        );


    /* If message box does not exist,
       create one */

    if (!messageBox) {

        const form =
            document.querySelector(
                "form"
            );


        if (!form) {

            alert(message);

            return;

        }


        messageBox =
            document.createElement(
                "div"
            );


        messageBox.id =
            "authMessage";


        form.parentNode.insertBefore(
            messageBox,
            form
        );

    }


    messageBox.className =
        `alert alert-${type} mb-3`;


    messageBox.innerHTML = `

        <i
            class="
                bi
                ${
                    type === "success"
                    ?
                    "bi-check-circle-fill"
                    :
                    type === "danger"
                    ?
                    "bi-exclamation-triangle-fill"
                    :
                    "bi-info-circle-fill"
                }
                me-2
            "
        ></i>

        ${message}

    `;


    messageBox.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


/* =========================================================
   UPDATE NAVBAR USER
========================================================= */

function updateNavbarUser() {

    const user =
        getCurrentUser();


    if (!user) {

        return;

    }


    /* User name */

    document
        .querySelectorAll(
            "[data-user-name]"
        )
        .forEach(
            element => {

                element.textContent =
                    user.name;

            }
        );


    /* User email */

    document
        .querySelectorAll(
            "[data-user-email]"
        )
        .forEach(
            element => {

                element.textContent =
                    user.email;

            }
        );


    /* Avatar */

    document
        .querySelectorAll(
            "[data-user-avatar]"
        )
        .forEach(
            element => {

                element.textContent =
                    user.avatar ||
                    getInitials(
                        user.name
                    );

            }
        );

}


/* =========================================================
   PROTECT PAGE
========================================================= */

function protectPage() {

    if (!isLoggedIn()) {

        window.location.href =
            "login.html";

        return false;

    }


    return true;

}


/* =========================================================
   REDIRECT IF ALREADY LOGGED IN
========================================================= */

function redirectIfLoggedIn() {

    if (
        isLoggedIn()
    ) {

        window.location.href =
            "index.html";

    }

}


/* =========================================================
   FORGOT PASSWORD
========================================================= */

function forgotPassword() {

    const email =
        prompt(
            "Enter your registered email address:"
        );


    if (!email) {

        return;

    }


    const normalizedEmail =
        email
        .trim()
        .toLowerCase();


    const users =
        getUsers();


    const user =
        users.find(
            item =>
            item.email ===
            normalizedEmail
        );


    if (!user) {

        showAuthMessage(
            "No account found with this email.",
            "danger"
        );

        return;

    }


    /*
       Frontend-only project:
       There is no real email server.
    */

    const newPassword =
        prompt(
            "Enter a new password:"
        );


    if (!newPassword) {

        return;

    }


    if (
        newPassword.length < 6
    ) {

        showAuthMessage(
            "Password must contain at least 6 characters.",
            "danger"
        );

        return;

    }


    user.password =
        newPassword;


    saveUsers(
        users
    );


    showAuthMessage(
        "Password reset successfully. You can now login.",
        "success"
    );

}


/* =========================================================
   EDIT CURRENT USER
========================================================= */

function updateCurrentUser(
    updatedData
) {

    const currentUser =
        getCurrentUser();


    if (!currentUser) {

        return false;

    }


    const users =
        getUsers();


    const index =
        users.findIndex(
            user =>
            user.id ===
            currentUser.id
        );


    if (
        index === -1
    ) {

        return false;

    }


    users[index] = {

        ...users[index],

        ...updatedData

    };


    saveUsers(
        users
    );


    const updatedUser = {

        ...currentUser,

        ...updatedData

    };


    saveCurrentUser(
        updatedUser
    );


    localStorage.setItem(
        "shopNovaProfile",
        JSON.stringify(
            updatedUser
        )
    );


    updateNavbarUser();


    return true;

}


/* =========================================================
   REGISTER FORM EVENT
========================================================= */

function initializeRegisterForm() {

    const form =
        document.getElementById(
            "registerForm"
        );


    if (!form) {

        return;

    }


    form.addEventListener(
        "submit",
        registerUser
    );


    const password =
        document.getElementById(
            "password"
        );


    const confirmPassword =
        document.getElementById(
            "confirmPassword"
        );


    if (password) {

        password.addEventListener(
            "input",
            function() {

                checkPasswordStrength(
                    this.value
                );

            }
        );

    }


    if (confirmPassword) {

        confirmPassword.addEventListener(
            "input",
            checkConfirmPassword
        );

    }

}


/* =========================================================
   LOGIN FORM EVENT
========================================================= */

function initializeLoginForm() {

    const form =
        document.getElementById(
            "loginForm"
        );


    if (!form) {

        return;

    }


    form.addEventListener(
        "submit",
        loginUser
    );

}


/* =========================================================
   PHONE INPUT
========================================================= */

function initializePhoneInput() {

    const phone =
        document.getElementById(
            "phone"
        );


    if (!phone) {

        return;

    }


    phone.addEventListener(
        "input",
        function() {

            this.value =
                this.value.replace(
                    /[^0-9+\-\s()]/g,
                    ""
                );

        }
    );

}


/* =========================================================
   PASSWORD SHOW/HIDE BUTTONS
========================================================= */

function initializePasswordButtons() {

    document
        .querySelectorAll(
            "[data-toggle-password]"
        )
        .forEach(
            button => {

                button.addEventListener(
                    "click",
                    function() {

                        const inputId =
                            this.dataset
                            .togglePassword;


                        const input =
                            document.getElementById(
                                inputId
                            );


                        const icon =
                            this.querySelector(
                                "i"
                            );


                        if (!input) {

                            return;

                        }


                        if (
                            input.type ===
                            "password"
                        ) {

                            input.type =
                                "text";


                            if (icon) {

                                icon.classList.remove(
                                    "bi-eye"
                                );

                                icon.classList.add(
                                    "bi-eye-slash"
                                );

                            }

                        } else {

                            input.type =
                                "password";


                            if (icon) {

                                icon.classList.remove(
                                    "bi-eye-slash"
                                );

                                icon.classList.add(
                                    "bi-eye"
                                );

                            }

                        }

                    }
                );

            }
        );

}


/* =========================================================
   INITIALIZE AUTH
========================================================= */

function initializeAuth() {

    initializeRegisterForm();

    initializeLoginForm();

    initializePhoneInput();

    initializePasswordButtons();

    updateNavbarUser();

}


/* =========================================================
   DOM READY
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        initializeAuth();

    }
);