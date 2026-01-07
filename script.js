let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

function addToCart(name, price) {
    cart.push({ name, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCart();
    alert(name + " added to cart");
}

function updateCart() {
    if (!cartItems) return;

    cartItems.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        cartItems.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
    });

    cartCount.innerText = cart.length;
    totalPrice.innerText = "Total: ₹" + total;
}

function checkout() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.price, 0);

    alert(
        "Order Successful!\n\n" +
        "Total Amount: ₹" + total + "\n\n" +
        "Thank you for shopping with ShopEase!"
    );

    cart = [];
    localStorage.removeItem("cart");
    updateCart();
}
