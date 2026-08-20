const express = require("express");

const db = require("../../db");

const {
    authenticateToken,
    requireRole
} = require("../auth");

const router = express.Router();


// ADMIN DASHBOARD STATISTICS
router.get(
    "/stats",
    authenticateToken,
    requireRole("admin"),
    async (req, res) => {

        try {

            const [[farmers]] = await db.execute(
                "SELECT COUNT(*) AS total FROM users WHERE role='farmer'"
            );

            const [[buyers]] = await db.execute(
                "SELECT COUNT(*) AS total FROM users WHERE role='buyer'"
            );

            const [[products]] = await db.execute(
                "SELECT COUNT(*) AS total FROM products"
            );

            const [[approved]] = await db.execute(
                "SELECT COUNT(*) AS total FROM products WHERE status='approved'"
            );

            const [[inquiries]] = await db.execute(
                "SELECT COUNT(*) AS total FROM inquiries"
            );

            res.json({
                farmers: farmers.total,
                buyers: buyers.total,
                products: products.total,
                approvedProducts: approved.total,
                inquiries: inquiries.total
            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to load dashboard statistics"
            });
        }
    }
);


// ADMIN VIEW PENDING PRODUCTS
router.get(
    "/products/pending",
    authenticateToken,
    requireRole("admin"),
    async (req, res) => {

        try {

            const [products] = await db.execute(`
                SELECT
                    products.*,
                    users.full_name AS farmer_name,
                    users.phone AS farmer_phone
                FROM products
                JOIN users
                    ON products.farmer_id = users.id
                WHERE products.status = 'pending'
                ORDER BY products.created_at DESC
            `);

            res.json(products);

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to load pending products"
            });
        }
    }
);


// APPROVE PRODUCT
router.put(
    "/products/:id/approve",
    authenticateToken,
    requireRole("admin"),
    async (req, res) => {

        try {

            await db.execute(
                `UPDATE products
                 SET status = 'approved'
                 WHERE id = ?`,
                [req.params.id]
            );

            res.json({
                message: "Product approved successfully"
            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to approve product"
            });
        }
    }
);


// REJECT PRODUCT
router.put(
    "/products/:id/reject",
    authenticateToken,
    requireRole("admin"),
    async (req, res) => {

        try {

            await db.execute(
                `UPDATE products
                 SET status = 'rejected'
                 WHERE id = ?`,
                [req.params.id]
            );

            res.json({
                message: "Product rejected"
            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to reject product"
            });
        }
    }
);


module.exports = router;