const express = require("express");

const db = require("../../db");

const {
    authenticateToken,
    requireRole
} = require("../auth");

const router = express.Router();


// GET MARKET PRICES
router.get("/", async (req, res) => {

    try {

        const [prices] = await db.execute(`
            SELECT *
            FROM market_prices
            ORDER BY recorded_date DESC
        `);

        res.json(prices);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Unable to load market prices"
        });
    }
});


// ADMIN ADD MARKET PRICE
router.post(
    "/",
    authenticateToken,
    requireRole("admin"),
    async (req, res) => {

        try {

            const {
                product_name,
                location,
                price,
                unit,
                recorded_date
            } = req.body;

            const [result] = await db.execute(
                `INSERT INTO market_prices
                (
                    product_name,
                    location,
                    price,
                    unit,
                    recorded_date
                )
                VALUES (?, ?, ?, ?, ?)`,
                [
                    product_name,
                    location,
                    price,
                    unit || "kg",
                    recorded_date
                ]
            );

            res.status(201).json({
                message: "Market price added",
                id: result.insertId
            });

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message: "Unable to add market price"
            });
        }
    }
);


module.exports = router;