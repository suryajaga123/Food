// Retrieve the cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartContainer = document.getElementById("cart-container");
const totalPriceDisplay = document.getElementById("total-price");

// Function to render the cart items
function renderCartItems() {
    // Clear previous cart items
    cartContainer.innerHTML = '';

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty</p>";
        return;
    }

    let totalPrice = 0;

    cart.forEach(item => {
        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <p>${item.name} - $${item.price} x ${item.quantity}</p>
            <p>Total: $${item.price * item.quantity}</p>
        `;

        cartContainer.appendChild(cartItem);

        totalPrice += item.price * item.quantity;
    });

    totalPriceDisplay.innerHTML = `Total: $${totalPrice}`;
}

// Call renderCartItems when the page loads
renderCartItems();
