const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect to MongoDB
mongoose.connect("mongodb+srv://admin:0123456789@inventorycluster.m1zwtah.mongodb.net/?appName=inventoryCluster")
.then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.error("Could not connect to MongoDB:", err);
});

// Define schema
const ProductSchema = new mongoose.Schema({
    id: Number,
    product: {
        productid: Number,
        category: String,
        price: Number,
        name: String,
        instock: Boolean
    }
});

// Create model
const Product = mongoose.model("Product", ProductSchema);


// GET ALL PRODUCTS
app.get("/product/get", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// CREATE A PRODUCT
app.post("/product/create", async (req, res) => {
    try {
        // The incoming request body should match the structure your assignment requires
        const newProduct = new Product({
            id: req.body.id,
            product: {
                productid: req.body.product.productid,
                category: req.body.product.category,
                price: req.body.product.price,
                name: req.body.product.name,
                instock: req.body.product.instock
            }
        });

        await newProduct.save();
        res.json({ message: "Product created successfully", product: newProduct });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// UPDATE A PRODUCT BY ID
app.put("/product/update/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const updatedProduct = await Product.findOneAndUpdate(
            { id: id },     // find by your "id" field, not Mongo _id
            {
                product: {
                    productid: req.body.product.productid,
                    category: req.body.product.category,
                    price: req.body.product.price,
                    name: req.body.product.name,
                    instock: req.body.product.instock
                }
            },
            { new: true }   // return updated document
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product updated successfully", product: updatedProduct });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// DELETE A PRODUCT BY ID
app.delete("/product/delete/:id", async (req, res) => {
    try {
        const id = req.params.id;

        const deletedProduct = await Product.findOneAndDelete({ id: id });

        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json({ message: "Product deleted successfully", product: deletedProduct });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Start server
app.listen(3001, () => {
    console.log("Server running on port 3001");
});