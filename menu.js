// Initializing the cart and search
let cart = [];
let cartCount = document.getElementById("cart-count");
let searchInput = document.getElementById("search-bar");

// Function to update the cart count
function updateCartCount() {
    let totalQuantity = cart.reduce((total, item) => total + item.quantity, 0); // Calculate total quantity
    cartCount.textContent = totalQuantity; // Update cart count displayed on the cart icon
}

// Function to update the cart view and display its contents
function updateCartView() {
    // This is optional, you can add logic to display cart items in a modal or cart dropdown
    console.log("Current Cart:", cart);
}

// Handling Add to Cart logic
const addButtons = document.querySelectorAll(".add-button");
addButtons.forEach(button => {
    button.addEventListener("click", (event) => {
        const menuCard = event.target.closest(".menu-card");
        const itemName = menuCard.getAttribute("data-name");
        const itemPrice = parseInt(menuCard.getAttribute("data-price"));

        // Add item to cart (including quantity as 1 for now)
        const existingItem = cart.find(item => item.name === itemName);
        if (existingItem) {
            existingItem.quantity += 1; // Increase quantity if item already in cart
        } else {
            cart.push({ name: itemName, price: itemPrice, quantity: 1 });
        }

        updateCartCount(); // Update cart count on UI
        updateCartView();  // Optional: Update cart view

        // Show quantity controls after adding to cart
        const quantityControls = menuCard.querySelector(".quantity-controls");
        quantityControls.style.display = "flex"; // Show quantity controls

        // Update quantity display
        menuCard.querySelector(".quantity").textContent = existingItem ? existingItem.quantity : 1;

        // Reattach event listeners for the increase and decrease buttons
        attachQuantityEventListeners(menuCard);

        // Store cart in localStorage
        localStorage.setItem("cart", JSON.stringify(cart));
    });
});

// Function to attach event listeners for quantity buttons
function attachQuantityEventListeners(menuCard) {
    const increaseButton = menuCard.querySelector(".increase");
    const decreaseButton = menuCard.querySelector(".decrease");

    increaseButton.addEventListener("click", () => {
        const itemName = menuCard.getAttribute("data-name");
        const item = cart.find(item => item.name === itemName);

        if (item) {
            item.quantity += 1;
            menuCard.querySelector(".quantity").textContent = item.quantity;
            updateCartCount(); // Update cart count after increasing
            updateCartView(); // Optional: Update cart view after quantity change
        }
    });

    decreaseButton.addEventListener("click", () => {
        const itemName = menuCard.getAttribute("data-name");
        const item = cart.find(item => item.name === itemName);

        if (item) {
            if (item.quantity > 1) {
                // Decrease the quantity if it's more than 1
                item.quantity -= 1;
                menuCard.querySelector(".quantity").textContent = item.quantity;
            } else {
                // If quantity is 1, remove the item from the cart
                cart = cart.filter(cartItem => cartItem.name !== itemName);
                menuCard.querySelector(".quantity-controls").style.display = "none"; // Hide quantity controls
            }

            updateCartCount(); // Update cart count on UI after removing item or updating quantity
            updateCartView(); // Optional: Update cart view after item removal or quantity change
        }
    });
}

// Search functionality for filtering menu items based on input
searchInput.addEventListener("input", () => {
    const query = searchInput.value.toLowerCase();
    const menuCards = document.querySelectorAll(".menu-card");

    menuCards.forEach(card => {
        const itemName = card.getAttribute("data-name").toLowerCase();
        if (itemName.includes(query)) {
            card.style.display = "block"; // Show matching items
        } else {
            card.style.display = "none"; // Hide non-matching items
        }
    });
});

// Function to handle Cart icon click (Optional)
document.getElementById("cart-icon").addEventListener("click", () => {
     // Display cart items as an alert (or use modal for better UI)
});

// Function to handle Location icon click (Optional)
// Function to handle Location icon click
document.getElementById("location-icon").addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;

                // Show latitude and longitude to the user
                alert(`Your location: Latitude ${latitude}, Longitude ${longitude}`);
                
                // Optional: Use a map API to select location visually
                displayLocationPicker(latitude, longitude);
            },
            (error) => {
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        alert("Location access denied by user.");
                        break;
                    case error.POSITION_UNAVAILABLE:
                        alert("Location information is unavailable.");
                        break;
                    case error.TIMEOUT:
                        alert("The request to get user location timed out.");
                        break;
                    default:
                        alert("An unknown error occurred.");
                        break;
                }
            }
        );
    } else {
        alert("Geolocation is not supported by your browser.");
    }
});

// Function to display a location picker (requires a map service like Google Maps or Mapbox)
function displayLocationPicker(latitude, longitude) {
    // Placeholder for integrating a map picker (e.g., Google Maps or Mapbox)
    alert(`Displaying location picker at Latitude ${latitude}, Longitude ${longitude}`);

    // Example: Use Google Maps API
    // const map = new google.maps.Map(document.getElementById("map"), {
    //     center: { lat: latitude, lng: longitude },
    //     zoom: 15,
    // });

    // Add a marker for the current location
    // new google.maps.Marker({
    //     position: { lat: latitude, lng: longitude },
    //     map,
    //     title: "Your Location",
    // });

    // Let the user pick a location and store it
}
