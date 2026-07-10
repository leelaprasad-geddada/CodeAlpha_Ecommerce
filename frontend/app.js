fetch("/api/products")
.then(res => res.json())
.then(products => {

    const container = document.getElementById("products");

    products.forEach(product => {

        container.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" width="200">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>

            <a href="product.html?id=${product.id}">
                <button>View Details</button>
            </a>
        </div>
        `;
    });

})
.catch(err => console.log(err));
