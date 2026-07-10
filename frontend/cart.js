const cartContainer = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ======================
// Display Cart
// ======================

function displayCart() {

    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <h2>Your cart is empty.</h2>
            <a href="products.html">
                Continue Shopping
            </a>
        `;

        totalPrice.innerHTML = "<h2>Total : ₹0</h2>";

        return;
    }

    let html = "";
    let total = 0;

    cart.forEach((item, index) => {

        let quantity = item.quantity || 1;

        let subtotal = quantity * item.price;

        total += subtotal;

        html += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="cart-details">

                <h2>${item.name}</h2>

                <p>${item.description}</p>

                <h3>₹${item.price}</h3>

                <p>

                    Quantity

                    <input
                    type="number"
                    min="1"
                    value="${quantity}"

                    onchange="updateQuantity(${index},this.value)">

                </p>

                <h3>

                    Subtotal : ₹${subtotal}

                </h3>

                <button
                onclick="removeItem(${index})">

                Remove

                </button>

            </div>

        </div>

        `;

    });

    cartContainer.innerHTML = html;

    totalPrice.innerHTML = `

        <h2>Total : ₹${total}</h2>

    `;

}

// ======================
// Update Quantity
// ======================

function updateQuantity(index, qty){

    qty = Number(qty);

    if(qty < 1){

        qty = 1;

    }

    cart[index].quantity = qty;

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    displayCart();

}

// ======================
// Remove Item
// ======================

function removeItem(index){

    if(confirm("Remove this product?")){

        cart.splice(index,1);

        localStorage.setItem(

            "cart",

            JSON.stringify(cart)

        );

        displayCart();

    }

}

// ======================
// Clear Cart
// ======================

function clearCart(){

    if(confirm("Clear entire cart?")){

        localStorage.removeItem("cart");

        cart = [];

        displayCart();

    }

}

// ======================
// Checkout
// ======================

function checkout(){

    if(cart.length===0){

        alert("Your cart is empty.");

        return;

    }

    window.location.href="checkout.html";

}

// ======================
// Start
// ======================

displayCart();
