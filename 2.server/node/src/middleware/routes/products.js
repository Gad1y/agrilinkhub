const express = require("express");

const db = require("../../db");

const {
    authenticateToken,
    requireRole
} = require("../auth");

const router = express.Router();


// GET APPROVED PRODUCTS
router.get("/", async (req, res) => {

    try {

        const [products] = await db.execute(`
            SELECT
                products.*,
                users.full_name AS farmer_name,
                users.phone AS farmer_phone
            FROM products
            JOIN users
                ON products.farmer_id = users.id
            WHERE products.status = 'approved'
            ORDER BY products.created_at DESC
        `);

        res.json(products);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to load products"
        });
    }
});

// FARMER ADD PRODUCT
router.post(
    "/",
    authenticateToken,
    requireRole("farmer"),
    async (req, res) => {

        try {

            const {
                name,
                category,
                description,
                quantity,
                unit,
                price,
                location,
                image_url,
                status
            } = req.body;

            if (!name || !quantity || !price) {
                return res.status(400).json({
                    message: "Name, quantity and price are required"
                });
            }

            const [result] = await db.execute(
                `INSERT INTO products
                (
                    farmer_id,
                    name,
                    category,
                    description,
                    quantity,
                    unit,
                    price,
                    location,
                    image_url,
                    status
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)` ,
                [
                    req.user.id,
                    name,
                    category || null,
                    description || null,
                    quantity,
                    unit || "kg",
                    price,
                    location || null,
                    image_url || null,
                    status === "inactive" ? "inactive" : "approved"
                ]
            );

            res.status(201).json({
                message: "Product submitted for approval",
                productId: result.insertId
            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to create product"
            });
        }
    }
);


// FARMER'S PRODUCTS
router.get(
    "/my-products",
    authenticateToken,
    requireRole("farmer"),
    async (req, res) => {

        try {

            const [products] = await db.execute(
                `SELECT *
                 FROM products
                 WHERE farmer_id = ?
                 ORDER BY created_at DESC`,
                [req.user.id]
            );

            res.json(products);

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to load your products"
            });
        }
    }
);

router.get("/:id", async (req, res) => {
    try {
        const [products] = await db.execute(`
            SELECT products.*, users.full_name AS farmer_name, users.phone AS farmer_phone
            FROM products JOIN users ON products.farmer_id = users.id
            WHERE products.id = ? AND products.status = 'approved'`,
            [req.params.id]
        );
        if (products.length === 0) return res.status(404).json({ message: "Product not found" });
        return res.json(products[0]);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Unable to load product" });
    }
});

router.put(
    "/:id",
    authenticateToken,
    requireRole("farmer"),
    async (req, res) => {
        try {
            const { name, category, quantity, unit, price, location, image_url, status } = req.body;
            const allowedStatus = ["pending", "approved", "inactive", "sold"];
            const fields = [];
            const values = [];
            const updates = { name, category, quantity, unit, price, location, image_url, status };

            Object.entries(updates).forEach(([field, value]) => {
                if (value !== undefined && (field !== "status" || allowedStatus.includes(value))) {
                    fields.push(`${field} = ?`);
                    values.push(value);
                }
            });
            if (fields.length === 0) return res.status(400).json({ message: "No valid updates supplied" });

            values.push(req.params.id, req.user.id);
            const [result] = await db.execute(
                `UPDATE products SET ${fields.join(", ")} WHERE id = ? AND farmer_id = ?`,
                values
            );
            if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found" });
            return res.json({ message: "Product updated" });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Unable to update product" });
        }
    }
);

router.delete(
    "/:id",
    authenticateToken,
    requireRole("farmer"),
    async (req, res) => {
        try {
            const [result] = await db.execute(
                "DELETE FROM products WHERE id = ? AND farmer_id = ?",
                [req.params.id, req.user.id]
            );
            if (result.affectedRows === 0) return res.status(404).json({ message: "Product not found" });
            return res.json({ message: "Product removed" });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Unable to remove product" });
        }
    }
);


module.exports = router;