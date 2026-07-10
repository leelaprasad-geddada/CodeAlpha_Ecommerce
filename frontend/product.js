const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const productContainer = document.getElementById("product");
const relatedContainer = document.getElementById("related-products");

let currentProduct = null;

// ============================
// Load Product
// ============================

async function loadProduct() {

    try {

        const response = await fetch(`/api/products/${productId}`);

        currentProduct = await response.json();

        displayProduct(currentProduct);

        loadRelatedProducts();

    }

    catch (error) {

        console.log(error);

        productContainer.innerHTML = `
            <h2>Product Not Found</h2>
        `;

    }

}

// ============================
// Display Product
// ============================

function displayProduct(product){

    productContainer.innerHTML = `

    <div class="product-card">

        <div class="product-image">

            <img src="${product.image}" alt="${product.name}">

        </div>

        <div class="product-details">

            <h1>${product.name}</h1>

            <p><strong>Category:</strong> ${product.category}</p>

            <h2 class="price">
                ₹${product.price}
            </h2>

            <p>${product.description}</p>

            <p>

                <strong>Availability:</strong>

                ${
                    product.stock > 0
                    ? "✅ In Stock"
                    : "❌ Out Of Stock"
                }

            </p>

            <label>

                Quantity

            </label>

            <br>

            <input
                type="number"
                id="qty"
                value="1"
                min="1"
                max="${product.stock}">

            <br>

            <button onclick="addToCart()">

                Add To Cart

            </button>

            <button onclick="buyNow()">

                Buy Now

            </button>

        </div>

    </div>

    `;

}

// ============================
// Add To Cart
// ============================

function addToCart(){

    let quantity = Number(

        document.getElementById("qty").value

    );

    let cart = JSON.parse(

        localStorage.getItem("cart")

    ) || [];

    const existing = cart.find(

        item => item.id == currentProduct.id

    );

    if(existing){

        existing.quantity += quantity;

    }

    else{

        cart.push({

            ...currentProduct,

            quantity

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    alert("Product Added To Cart");

}

// ============================
// Buy Now
// ============================

function buyNow(){

    addToCart();

    window.location.href="checkout.html";

}

// ============================
// Related Products
// ============================

async function loadRelatedProducts(){

    try{

        const response = await fetch("/api/products");

        const products = await response.json();

        let html="";

        products

        .filter(

            p => p.id != currentProduct.id

        )

        .slice(0,4)

        .forEach(product=>{

            html += `

            <div class="product-card">

                <img src="${product.image}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <h2>

                        ₹${product.price}

                    </h2>

                    <button

                    onclick="window.location='product.html?id=${product.id}'">

                    View Details

                    </button>

                </div>

            </div>

            `;

        });

        relatedContainer.innerHTML=html;

    }

    catch(error){

        console.log(error);

    }

}

// ============================
// Start
// ============================

loadProduct();
