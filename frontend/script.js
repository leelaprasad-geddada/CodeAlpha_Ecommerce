const productsContainer = document.getElementById("products");

// Load Products
async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        const products = await response.json();

        let html = "";

        products.forEach(product => {

            html += `

            <div class="product-card">

                <img src="${product.image}" alt="${product.name}">

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p>
                        ${product.description.substring(0, 80)}...
                    </p>

                    <h2 class="price">
                        ₹${product.price}
                    </h2>

                    <p>
                        <strong>Category:</strong>
                        ${product.category}
                    </p>

                    <button onclick="viewProduct(${product.id})">
                        View Details
                    </button>

                </div>

            </div>

            `;

        });

        productsContainer.innerHTML = html;

    }

    catch (error) {

        productsContainer.innerHTML =
        "<h2>Unable to Load Products</h2>";

        console.log(error);

    }

}

// Open Product Page

function viewProduct(id) {

    window.location.href =
    `product.html?id=${id}`;

}

// Load Products When Page Opens

loadProducts();
