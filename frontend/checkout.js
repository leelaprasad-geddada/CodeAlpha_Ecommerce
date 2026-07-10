const cart = JSON.parse(localStorage.getItem("cart")) || [];

const orderItems = document.getElementById("order-items");
const grandTotal = document.getElementById("grand-total");
const checkoutForm = document.getElementById("checkoutForm");

let total = 0;

// ===============================
// Display Order Summary
// ===============================

function displayOrder() {

    if (cart.length === 0) {

        orderItems.innerHTML = `
            <h3>Your cart is empty.</h3>
        `;

        grandTotal.innerHTML = "Total : ₹0";

        return;
    }

    let html = "";

    total = 0;

    cart.forEach(item => {

        const quantity = item.quantity || 1;

        const subtotal = quantity * item.price;

        total += subtotal;

        html += `

        <div class="summary-item">

            <div>

                <strong>${item.name}</strong>

                <br>

                Qty : ${quantity}

            </div>

            <div>

                ₹${subtotal}

            </div>

        </div>

        <hr>

        `;

    });

    orderItems.innerHTML = html;

    grandTotal.innerHTML = `Total : ₹${total}`;

}

displayOrder();

// ===============================
// Place Order
// ===============================

checkoutForm.addEventListener("submit", async function(e){

    e.preventDefault();

    if(cart.length===0){

        alert("Cart is Empty");

        return;

    }

    const customer_name =
        document.getElementById("name").value;

    const customer_email =
        document.getElementById("email").value;

    try{

        const response = await fetch("/api/orders",{

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify({

                customer_name,

                customer_email,

                total_amount:total

            })

        });

        const data = await response.json();

        if(data.success){

            alert("Order Placed Successfully!\nOrder ID : " + data.orderId);

            localStorage.removeItem("cart");

            window.location.href="index.html";

        }

        else{

            alert("Order Failed");

        }

    }

    catch(error){

        console.log(error);

        alert("Server Error");

    }

});
