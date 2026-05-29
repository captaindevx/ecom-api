const express = require("express");
const app = express();
const fs = require('fs');

app.use(express.json());

const products = JSON.parse(
    fs.readFileSync("./data/product.json", "utf8")
);

// GET ALL PRODUCTS
app.get('/api/v1/products', (req, res) => {

    res.status(200).json({
        status: "success",
        results: products.length,
        data: {
            products
        }
    });

});

// GET SINGLE PRODUCT
app.get('/api/v1/products/:id', (req, res) => {

    const id = req.params.id * 1;

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            status: "fail",
            message: "Product not found"
        });
    }

    res.status(200).json({
        status: "success",
        data: {
            product
        }
    });

});

// CREATE PRODUCT
app.post('/api/v1/products', (req, res) => {

    const body = req.body;

    const newId = products.at(-1).id + 1;

    const newProduct = Object.assign({ id: newId }, body);

    products.push(newProduct);

    fs.writeFile(
        './data/product.json',
        JSON.stringify(products),
        (err) => {

            if (err) {
                return res.status(500).json({
                    status: 'error',
                    message: 'Could not save product'
                });
            }

            res.status(201).json({
                status: 'success',
                data: {
                    product: newProduct
                }
            });

        }
    );

});

// START SERVER
app.listen(5000, () => {
    console.log("server is running on port 5000");
});