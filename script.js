

const foods = [

    {
        id: 1,
        name: "Royal Chicken Biryani",
        category: "Biryani",
        price: 249,
        rating: 4.9,
        tag: "Bestseller",
        description: "Aromatic rice with traditional spices.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=700"
    },

    {
        id: 2,
        name: "Masala Dosa",
        category: "South Indian",
        price: 129,
        rating: 4.8,
        tag: "Popular",
        description: "Crispy dosa with delicious potato masala.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700"
    },

    {
        id: 3,
        name: "Paneer Tikka",
        category: "Snacks",
        price: 189,
        rating: 4.7,
        tag: "Chef Special",
        description: "Grilled paneer with Indian spices.",
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700"
    },

    {
        id: 4,
        name: "Gulab Jamun",
        category: "Desserts",
        price: 99,
        rating: 4.9,
        tag: "Sweet Treat",
        description: "Soft traditional Indian dessert.",
        image: "https://images.unsplash.com/photo-1666190092159-6f9c4c1d1c2e?w=700"
    },

    {
        id: 5,
        name: "Fresh Mango Shake",
        category: "Drinks",
        price: 119,
        rating: 4.6,
        tag: "Refreshing",
        description: "Fresh mango shake with creamy texture.",
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=700"
    },

    {
        id: 6,
        name: "Veg Biryani",
        category: "Biryani",
        price: 179,
        rating: 4.8,
        tag: "Popular",
        description: "Delicious vegetable biryani.",
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=700"
    },

    {
        id: 7,
        name: "Samosa",
        category: "Snacks",
        price: 49,
        rating: 4.7,
        tag: "Classic",
        description: "Crispy Indian snack with spicy filling.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"
    },

    {
        id: 8,
        name: "Chocolate Cake",
        category: "Desserts",
        price: 149,
        rating: 4.9,
        tag: "Sweet",
        description: "Rich and delicious chocolate cake.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
    },

    {
        id: 9,
        name: "Cold Coffee",
        category: "Drinks",
        price: 89,
        rating: 4.6,
        tag: "Refreshing",
        description: "Chilled coffee with creamy milk.",
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"
    }

];


/* CART AND WISHLIST */

let cart = [];

let wishlist = [];


/* DISPLAY FOOD CARDS */

function displayFood(items) {

    const container = document.getElementById("food-container");

    container.innerHTML = "";

    if (items.length === 0) {

        container.innerHTML =
            `<p class="empty-message">No food items found.</p>`;

        return;

    }

    items.forEach(function(food) {

        const isLiked = wishlist.includes(food.id);

        container.innerHTML += `

            <div class="food-card">

                <div class="food-image">

                    <img
                        src="${food.image}"
                        alt="${food.name}"
                        loading="lazy">

                    <span class="food-tag">
                        ${food.tag}
                    </span>

                    <button
                        class="wishlist-btn ${isLiked ? 'active' : ''}"
                        onclick="toggleWishlist(${food.id})"
                        aria-label="Add ${food.name} to wishlist">

                        <i class="${isLiked ? 'fa-solid' : 'fa-regular'} fa-heart"></i>

                    </button>

                </div>


                <div class="food-info">

                    <h3>${food.name}</h3>

                    <p class="food-description">
                        ${food.description}
                    </p>

                    <div class="food-meta">

                        <span class="rating">
                            ⭐ ${food.rating}
                        </span>

                        <span class="food-price">
                            ₹${food.price}
                        </span>

                    </div>

                    <button
                        class="add-btn"
                        onclick="addToCart(${food.id})">

                        <i class="fa-solid fa-plus"></i>
                        Add To Cart

                    </button>

                </div>

            </div>

        `;

    });

}


/* ADD FOOD TO CART */

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    updateCart();

    alert(food.name + " added to your cart!");

}


/* UPDATE CART COUNT AND TOTAL */

function updateCart() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count").innerText = count;

    const total = cart.reduce(
        (sum, item) => sum + (item.price * item.quantity),
        0
    );

    document.getElementById("cart-total").innerText =
        "₹" + total;

}


/* OPEN CART */

function openCart() {

    renderCart();

    document
        .getElementById("cart-overlay")
        .classList.add("show");

}


/* CLOSE CART */

function closeCart() {

    document
        .getElementById("cart-overlay")
        .classList.remove("show");

}


/* DISPLAY CART ITEMS */

function renderCart() {

    const container = document.getElementById("cart-items");

    container.innerHTML = "";

    if (cart.length === 0) {

        container.innerHTML =
            `<p class="empty-message">Your cart is empty!</p>`;

        updateCart();

        return;

    }

    cart.forEach(function(item) {

        container.innerHTML += `

            <div class="cart-item">

                <div>

                    <h4>${item.name}</h4>

                    <p>₹${item.price}</p>

                </div>


                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

            </div>

        `;

    });

    updateCart();

}


/* CHANGE FOOD QUANTITY */

function changeQuantity(id, change) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        cart = cart.filter(food => food.id !== id);

    }

    renderCart();

}


/* SEARCH FOOD */

function searchFood() {

    const value = document
        .getElementById("search")
        .value.toLowerCase();

    const result = foods.filter(function(food) {

        return (
            food.name.toLowerCase().includes(value) ||
            food.category.toLowerCase().includes(value)
        );

    });

    displayFood(result);

}


/* FILTER CATEGORY */

function filterCategory(category) {

    document.getElementById("search").value = "";

    if (category === "All") {

        displayFood(foods);

        return;

    }

    const result = foods.filter(function(food) {

        return food.category === category;

    });

    displayFood(result);

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });

}


/* WISHLIST FUNCTION */

function toggleWishlist(id) {

    if (typeof id !== "number") {

        alert("Select a food item to add to wishlist.");

        return;

    }

    if (wishlist.includes(id)) {

        wishlist = wishlist.filter(item => item !== id);

    } else {

        wishlist.push(id);

    }

    displayFood(foods);

}


/* MOBILE NAVIGATION */

function toggleMenu() {

    document
        .getElementById("navLinks")
        .classList.toggle("show");

}


/* CHECKOUT */

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert(
        "Thank you for choosing Khadya! " +
        "Online checkout will be available soon."
    );

}


/* NEWSLETTER */

document
    .getElementById("newsletter-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document
            .getElementById("newsletter-email")
            .value;

        alert("Thank you for subscribing!");

        this.reset();

    });


/* INITIALIZE WEBSITE */

displayFood(foods);

updateCart();