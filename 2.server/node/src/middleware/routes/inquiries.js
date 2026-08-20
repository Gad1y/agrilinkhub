const express = require("express");

const db = require("../../db");

const {
    authenticateToken,
    requireRole
} = require("../auth");

const router = express.Router();


// BUYER SENDS INQUIRY
router.post(
    "/",
    authenticateToken,
    requireRole("buyer"),
    async (req, res) => {
        let connection;
        try {

            const {
                product_id,
                quantity,
                message
            } = req.body;

            if (!product_id || !Number.isFinite(Number(quantity)) || Number(quantity) <= 0) {
                return res.status(400).json({
                    message: "Product and quantity are required"
                });
            }

            connection = await db.getConnection();
            await connection.beginTransaction();

            const [products] = await connection.execute(
                `SELECT id, farmer_id, quantity
                 FROM products
                 WHERE id = ? AND status = 'approved' AND quantity >= ?
                 FOR UPDATE`,
                [product_id, quantity]
            );

            if (products.length === 0) {
                await connection.rollback();
                connection.release();
                return res.status(404).json({
                    message: "Product not found"
                });
            }

            const farmerId = products[0].farmer_id;

            const [result] = await connection.execute(
                `INSERT INTO inquiries
                (
                    product_id,
                    buyer_id,
                    farmer_id,
                    quantity,
                    message
                )
                VALUES (?, ?, ?, ?, ?)`,
                [
                    product_id,
                    req.user.id,
                    farmerId,
                    quantity,
                    message || null
                ]
            );

            await connection.execute(
                `UPDATE products SET quantity = quantity - ? WHERE id = ? AND quantity >= ?`,
                [quantity, product_id, quantity]
            );

            await connection.execute(
                `INSERT INTO notifications (user_id, inquiry_id, message)
                 VALUES (?, ?, ?)`,
                [farmerId, result.insertId, `${quantity} kg booking received for product #${product_id}`]
            );

            await connection.commit();
            connection.release();

            res.status(201).json({
                message: "Inquiry sent successfully",
                inquiryId: result.insertId
            });

        } catch (error) {

            if (connection) {
                await connection.rollback().catch(() => {});
                connection.release();
            }

            console.error(error);

            res.status(500).json({
                message: "Unable to send inquiry"
            });
        }
    }
);


// FARMER VIEW INQUIRIES
router.get(
    "/farmer",
    authenticateToken,
    requireRole("farmer"),
    async (req, res) => {

        try {

            const [inquiries] = await db.execute(
                `SELECT
                    inquiries.*,
                    products.name AS product_name,
                    users.full_name AS buyer_name,
                    users.phone AS buyer_phone
                 FROM inquiries
                 JOIN products
                    ON inquiries.product_id = products.id
                 JOIN users
                    ON inquiries.buyer_id = users.id
                 WHERE inquiries.farmer_id = ?
                 ORDER BY inquiries.created_at DESC`,
                [req.user.id]
            );

            res.json(inquiries);

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to load inquiries"
            });
        }
    }
);

router.get(
    "/farmer/notifications",
    authenticateToken,
    requireRole("farmer"),
    async (req, res) => {
        try {
            const [notifications] = await db.execute(
                `SELECT id, message, is_read, created_at
                 FROM notifications
                 WHERE user_id = ?
                 ORDER BY created_at DESC`,
                [req.user.id]
            );
            return res.json(notifications);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Unable to load notifications" });
        }
    }
);

router.patch(
    "/farmer/notifications/read",
    authenticateToken,
    requireRole("farmer"),
    async (req, res) => {
        try {
            await db.execute("UPDATE notifications SET is_read = 1 WHERE user_id = ?", [req.user.id]);
            return res.json({ message: "Notifications marked as read" });
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Unable to update notifications" });
        }
    }
);


module.exports = router;