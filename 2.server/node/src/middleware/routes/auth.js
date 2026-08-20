const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const db = require("../../db");
const { authenticateToken } = require("../auth");

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const { full_name, email, phone, password, role, location } = req.body;
        if (!full_name || !email || !password) {
            return res.status(400).json({ message: "Full name, email and password are required" });
        }

        const userRole = ["farmer", "buyer"].includes(role) ? role : "farmer";
        const [existing] = await db.execute("SELECT id FROM users WHERE email = ?", [email]);
        if (existing.length > 0) {
            return res.status(409).json({ message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const [legacyAccount] = await db.execute(
            "INSERT INTO p2phub (email, password, products, market_price, inquiries) VALUES (?, ?, 0, 0, '')",
            [email, hashedPassword]
        );
        const [result] = await db.execute(
            `INSERT INTO users (p2phub_user_id, full_name, email, phone, password, role, location)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [legacyAccount.insertId, full_name, email, phone || null, hashedPassword, userRole, location || null]
        );

        return res.status(201).json({ message: "Account created successfully", userId: result.insertId });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const [users] = await db.execute("SELECT * FROM users WHERE email = ?", [email]);
        if (users.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = users[0];
        if (!(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.full_name,
                full_name: user.full_name,
                email: user.email,
                phone: user.phone,
                role: user.role,
                location: user.location,
            },
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
});

router.get("/profile", authenticateToken, async (req, res) => {
    try {
        const [users] = await db.execute(
            "SELECT id, full_name, email, phone, role, location FROM users WHERE id = ?",
            [req.user.id]
        );
        if (users.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.json({ user: { ...users[0], name: users[0].full_name } });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
});

router.patch("/profile", authenticateToken, async (req, res) => {
    try {
        const { full_name, phone, location } = req.body;
        const [result] = await db.execute(
            "UPDATE users SET full_name = COALESCE(?, full_name), phone = COALESCE(?, phone), location = COALESCE(?, location) WHERE id = ?",
            [full_name || null, phone || null, location || null, req.user.id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
        return res.json({ message: "Profile updated" });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Unable to update profile" });
    }
});

router.post("/logout", (req, res) => res.json({ message: "Logged out" }));

module.exports = router;
