/* =========================================
   SHOP EASE - E-COMMERCE JAVASCRIPT
========================================= */


/* =========================================
   CART DATA
========================================= */

let cart =
    JSON.parse(localStorage.getItem("cart")) || [];


/* =========================================
   WISHLIST DATA
========================================= */

let wishlist =
    JSON.parse(localStorage.getItem("wishlist")) || [];


/* =========================================
   GET HTML ELEMENTS
========================================= */

const cartCount =
    document.getElementById("cartCount");

const cartItems =
    document.getElementById("cartItems");

const subtotalElement =
    document.getElementById("subtotal");

const deliveryElement =
    document.getElementById("delivery");

const totalPriceElement =
    document.getElementById("totalPrice");

const notification =
    document.getElementById("notification");


/* =========================================
   ADD PRODUCT TO CART
========================================= */

function addToCart(name, price) {

    /*
       Check whether product already exists
       in the cart.
    */

    const existingProduct =
        cart.find(item => item.name === name);


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            name: name,

            price: price,

            quantity: 1

        });

    }


    saveCart();

    showNotification(
        name + " added to cart 🛒"
    );
}


/* =========================================
   SAVE CART
========================================= */

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCart();
}


/* =========================================
   UPDATE CART
========================================= */

function updateCart() {

    if (!cartItems) {
        return;
    }


    cartItems.innerHTML = "";


    /*
       Empty cart
    */

    if (cart.length === 0) {

        cartItems.innerHTML = `

            <div class="empty-cart">

                <h3>
                    🛒 Your cart is empty
                </h3>

                <p>
                    Add some products to get started.
                </p>

            </div>

        `;

    }


    let subtotal = 0;


    /*
       Display every cart item
    */

    cart.forEach((item, index) => {

        const itemTotal =
            item.price * item.quantity;


        subtotal += itemTotal;


        cartItems.innerHTML += `

            <div class="cart-item">

                <div class="cart-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        ₹${item.price} ×
                        ${item.quantity}
                    </p>

                </div>


                <div class="quantity-controls">

                    <button
                        onclick="changeQuantity(${index}, -1)">
                        −
                    </button>

                    <span>
                        ${item.quantity}
                    </span>

                    <button
                        onclick="changeQuantity(${index}, 1)">
                        +
                    </button>

                </div>


                <strong>
                    ₹${itemTotal}
                </strong>


                <button
                    class="remove-btn"
                    onclick="removeFromCart(${index})">

                    Remove

                </button>

            </div>

        `;

    });


    /*
       Delivery charge
    */

    let delivery = 0;


    if (subtotal > 0 && subtotal < 999) {

        delivery = 99;

    }


    /*
       Total
    */

    const total =
        subtotal + delivery;


    /*
       Update HTML
    */

    if (subtotalElement) {

        subtotalElement.innerText =
            "₹" + subtotal;

    }


    if (deliveryElement) {

        deliveryElement.innerText =
            delivery === 0
                ? "FREE"
                : "₹" + delivery;

    }


    if (totalPriceElement) {

        totalPriceElement.innerText =
            "₹" + total;

    }


    /*
       Cart count
    */

    const totalQuantity =
        cart.reduce(
            (sum, item) =>
                sum + item.quantity,
            0
        );


    if (cartCount) {

        cartCount.innerText =
            totalQuantity;

    }

}


/* =========================================
   CHANGE QUANTITY
========================================= */

function changeQuantity(index, change) {

    if (!cart[index]) {
        return;
    }


    cart[index].quantity += change;


    /*
       Remove product if quantity becomes 0
    */

    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    saveCart();

}


/* =========================================
   REMOVE FROM CART
========================================= */

function removeFromCart(index) {

    if (!cart[index]) {
        return;
    }


    const productName =
        cart[index].name;


    cart.splice(index, 1);


    saveCart();


    showNotification(
        productName + " removed from cart"
    );

}


/* =========================================
   CHECKOUT
========================================= */

function checkout() {

    if (cart.length === 0) {

        showNotification(
            "Your cart is empty!"
        );

        return;
    }


    let subtotal = 0;


    cart.forEach(item => {

        subtotal +=
            item.price * item.quantity;

    });


    let delivery =
        subtotal >= 999
            ? 0
            : 99;


    let total =
        subtotal + delivery;


    /*
       Confirm order
    */

    const confirmation =
        confirm(

            "Order Summary\n\n" +

            "Subtotal: ₹" +
            subtotal +

            "\nDelivery: " +
            (delivery === 0
                ? "FREE"
                : "₹" + delivery) +

            "\nTotal: ₹" +
            total +

            "\n\nPlace your order?"

        );


    if (!confirmation) {

        return;

    }


    /*
       Generate order ID
    */

    const orderId =
        "SE" +
        Date.now()
            .toString()
            .slice(-6);


    alert(

        "🎉 Order Successful!\n\n" +

        "Order ID: " +
        orderId +

        "\nTotal Amount: ₹" +
        total +

        "\n\n" +

        "Thank you for shopping with ShopEase!"

    );


    /*
       Clear cart
    */

    cart = [];


    localStorage.removeItem(
        "cart"
    );


    updateCart();

}


/* =========================================
   SEARCH PRODUCTS
========================================= */

function searchProducts() {

    const searchInput =
        document.getElementById(
            "searchInput"
        );


    const searchValue =
        searchInput.value
            .toLowerCase()
            .trim();


    const products =
        document.querySelectorAll(
            ".product"
        );


    products.forEach(product => {

        const productName =
            product
                .dataset
                .name
                .toLowerCase();


        if (
            productName.includes(
                searchValue
            )
        ) {

            product.style.display =
                "";

        } else {

            product.style.display =
                "none";

        }

    });

}


/* =========================================
   CATEGORY FILTER
========================================= */

function filterProducts() {

    const category =
        document.getElementById(
            "categoryFilter"
        ).value;


    const products =
        document.querySelectorAll(
            ".product"
        );


    products.forEach(product => {

        const productCategory =
            product.dataset.category;


        if (
            category === "all" ||
            productCategory === category
        ) {

            product.style.display =
                "";

        } else {

            product.style.display =
                "none";

        }

    });

}


/* =========================================
   SORT PRODUCTS
========================================= */

function sortProducts() {

    const sortValue =
        document.getElementById(
            "sortFilter"
        ).value;


    const container =
        document.getElementById(
            "productsContainer"
        );


    const products =
        Array.from(
            container.querySelectorAll(
                ".product"
            )
        );


    if (sortValue === "low") {

        products.sort(
            (a, b) =>
                Number(a.dataset.price) -
                Number(b.dataset.price)
        );

    }


    if (sortValue === "high") {

        products.sort(
            (a, b) =>
                Number(b.dataset.price) -
                Number(a.dataset.price)
        );

    }


    products.forEach(product => {

        container.appendChild(product);

    });

}


/* =========================================
   WISHLIST
========================================= */

function toggleWishlist(button) {

    const product =
        button.closest(".product");


    const productName =
        product.dataset.name;


    if (
        wishlist.includes(
            productName
        )
    ) {

        wishlist =
            wishlist.filter(
                name =>
                    name !== productName
            );


        button.innerText = "♡";


        showNotification(
            "Removed from wishlist"
        );

    } else {

        wishlist.push(
            productName
        );


        button.innerText = "♥";


        showNotification(
            "Added to wishlist ❤️"
        );

    }


    localStorage.setItem(
        "wishlist",
        JSON.stringify(wishlist)
    );

}


/* =========================================
   PRODUCT DETAILS
========================================= */

function showProductDetails(
    name,
    image,
    price,
    description
) {

    const modal =
        document.getElementById(
            "productModal"
        );


    const details =
        document.getElementById(
            "productDetails"
        );


    details.innerHTML = `

        <div class="product-details">

            <img
                src="${image}"
                alt="${name}"
                class="product-details-image"
            >


            <h2>
                ${name}
            </h2>


            <div class="rating">
                ⭐⭐⭐⭐⭐
            </div>


            <h2>
                ₹${price}
            </h2>


            <p>
                ${description}
            </p>


            <button
                class="add-btn"
                onclick="addToCart('${name}', ${price})">

                🛒 Add to Cart

            </button>

        </div>

    `;


    modal.style.display =
        "block";

}


/* =========================================
   CLOSE PRODUCT DETAILS
========================================= */

function closeProductDetails() {

    const modal =
        document.getElementById(
            "productModal"
        );


    modal.style.display =
        "none";

}


/* =========================================
   LOGIN MODAL
========================================= */

function openLogin() {

    const modal =
        document.getElementById(
            "loginModal"
        );


    modal.style.display =
        "block";

}


/* =========================================
   CLOSE LOGIN
========================================= */

function closeLogin() {

    const modal =
        document.getElementById(
            "loginModal"
        );


    modal.style.display =
        "none";

}


/* =========================================
   LOGIN USER
========================================= */

function loginUser(event) {

    event.preventDefault();


    const email =
        event.target
            .querySelector(
                'input[type="email"]'
            )
            .value;


    showNotification(
        "Welcome back! 👋"
    );


    alert(
        "Login successful!\n\n" +
        "Welcome to ShopEase."
    );


    closeLogin();


    /*
       Store simple login state
    */

    localStorage.setItem(
        "loggedIn",
        "true"
    );

    localStorage.setItem(
        "userEmail",
        email
    );

}


/* =========================================
   DARK MODE
========================================= */

function toggleDarkMode() {

    document.body.classList.toggle(
        "dark-mode"
    );


    const darkMode =
        document.body.classList.contains(
            "dark-mode"
        );


    localStorage.setItem(
        "darkMode",
        darkMode
    );


    const button =
        document.getElementById(
            "darkModeBtn"
        );


    if (darkMode) {

        button.innerText =
            "☀️";

    } else {

        button.innerText =
            "🌙";

    }

}


/* =========================================
   LOAD DARK MODE
========================================= */

function loadDarkMode() {

    const darkMode =
        localStorage.getItem(
            "darkMode"
        );


    if (darkMode === "true") {

        document.body.classList.add(
            "dark-mode"
        );


        const button =
            document.getElementById(
                "darkModeBtn"
            );


        if (button) {

            button.innerText =
                "☀️";

        }

    }

}


/* =========================================
   CONTACT FORM
========================================= */

function submitContact(event) {

    event.preventDefault();


    const name =
        document.getElementById(
            "contactName"
        ).value;


    showNotification(
        "Thank you, " +
        name +
        "! Your message was sent."
    );


    event.target.reset();

}


/* =========================================
   NOTIFICATION
========================================= */

function showNotification(message) {

    if (!notification) {
        return;
    }


    notification.innerText =
        message;


    notification.classList.add(
        "show"
    );


    setTimeout(() => {

        notification.classList.remove(
            "show"
        );

    }, 2500);

}


/* =========================================
   CLOSE MODALS WHEN CLICKING OUTSIDE
========================================= */

window.addEventListener(
    "click",
    function(event) {

        const loginModal =
            document.getElementById(
                "loginModal"
            );


        const productModal =
            document.getElementById(
                "productModal"
            );


        if (
            event.target ===
            loginModal
        ) {

            closeLogin();

        }


        if (
            event.target ===
            productModal
        ) {

            closeProductDetails();

        }

    }
);


/* =========================================
   INITIALIZE WEBSITE
========================================= */

loadDarkMode();

updateCart();