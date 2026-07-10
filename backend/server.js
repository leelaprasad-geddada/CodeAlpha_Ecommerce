const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

// =======================
// Middleware
// =======================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve Frontend Files

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "index.html"));
});
// =======================
// MySQL Connection
// =======================

const db = mysql.createConnection({
    host: "localhost",
    user: "hema",          // Change if needed
    password: "Hema@123",          // Enter your MySQL password
    database: "ecommerce"
});

db.connect((err) => {

    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
        return;
    }

    console.log("MySQL Connected Successfully");

});

// =======================
// HOME PAGE
// =======================

app.get("/", (req, res) => {

    res.sendFile(path.join(__dirname, "frontend", "index.html"));

});

// =======================
// PRODUCTS
// =======================

// Get All Products

app.get("/api/products", (req, res) => {

    db.query("SELECT * FROM products", (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: err.message
            });

        }

        res.json(result);

    });

});

// Get Single Product

app.get("/api/products/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "SELECT * FROM products WHERE id=?",
        [id],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            if (result.length === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Product Not Found"
                });

            }

            res.json(result[0]);

        }
    );

});

// =======================
// REGISTER
// =======================

app.post("/api/register", (req, res) => {

    const { name, email, password } = req.body;

    const sql =
        "INSERT INTO users(name,email,password) VALUES(?,?,?)";

    db.query(
        sql,
        [name, email, password],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            res.json({

                success: true,
                message: "Registration Successful"

            });

        }
    );

});

// =======================
// LOGIN
// =======================

app.post("/api/login", (req, res) => {

    const { email, password } = req.body;

    const sql =
        "SELECT * FROM users WHERE email=? AND password=?";

    db.query(
        sql,
        [email, password],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            if (result.length > 0) {

                res.json({

                    success: true,
                    user: result[0]

                });

            }

            else {

                res.json({

                    success: false,
                    message: "Invalid Email or Password"

                });

            }

        }

    );

});

// =======================
// PLACE ORDER
// =======================

app.post("/api/orders", (req, res) => {

    const {

        customer_name,
        customer_email,
        total_amount

    } = req.body;

    const sql =
        `INSERT INTO orders
        (customer_name,customer_email,total_amount)
        VALUES (?,?,?)`;

    db.query(
        sql,
        [
            customer_name,
            customer_email,
            total_amount
        ],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            res.json({

                success: true,
                orderId: result.insertId

            });

        }

    );

});

// =======================
// GET ORDERS
// =======================

app.get("/api/orders", (req, res) => {

    db.query("SELECT * FROM orders", (err, result) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: err.message
            });

        }

        res.json(result);

    });

});

// =======================
// PAGE ROUTES
// =======================

app.get("/products", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "products.html"));
});

app.get("/product", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "product.html"));
});

app.get("/cart", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "cart.html"));
});

app.get("/checkout", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "checkout.html"));
});

app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "login.html"));
});

app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "register.html"));
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

