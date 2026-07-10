const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");

let allProducts = [];

// ===========================
// Load Products
// ===========================

async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        allProducts = await response.json();

        displayProducts(allProducts);

    } catch (error) {

        console.log(error);

        productsContainer.innerHTML = `
            <h2>Unable to load products.</h2>
        `;
    }
}

// ===========================
// Display Products
// ===========================

function displayProducts(products) {

    let html = "";

    if (products.length === 0) {

        html = `
            <h2>No Products Found</h2>
        `;

        productsContainer.innerHTML = html;

        return;
    }

    products.forEach(product => {

        html += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>
                    ${product.description.substring(0,80)}...
                </p>

                <p>
                    <strong>Category:</strong>
                    ${product.category}
                </p>

                <h2 class="price">
                    ₹${product.price}
                </h2>

                <button onclick="viewProduct(${product.id})">
                    View Details
                </button>

                <br><br>

                <button onclick="addToCart(${product.id})">
                    Add To Cart
                </button>

            </div>

        </div>

        `;
    });

    productsContainer.innerHTML = html;
}

// ===========================
// Search Products
// ===========================

function searchProducts() {

    const keyword = searchInput.value.toLowerCase();

    const filtered = allProducts.filter(product =>

        product.name.toLowerCase().includes(keyword) ||

        product.category.toLowerCase().includes(keyword)

    );

    displayProducts(filtered);
}

// Live Search
searchInput.addEventListener("keyup", searchProducts);

// ===========================
// View Product
// ===========================

function viewProduct(id) {

    window.location.href = `product.html?id=${id}`;

}

// ===========================
// Add To Cart
// ===========================

function addToCart(id) {

    const product = allProducts.find(item => item.id === id);

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.id === id);

    if (existing) {

        existing.quantity += 1;

    } else {

        cart.push({

            ...product,

            quantity: 1

        });

    }

    localStorage.setItem(

        "cart",

        JSON.stringify(cart)

    );

    alert(product.name + " added to cart.");

}

// ===========================
// Start
// ===========================

loadProducts();
