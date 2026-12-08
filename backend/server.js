const express = require("express");
const cors = require("cors");
const db = require("./db");
require("dotenv").config();

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

// Test backend API
app.get("/api/test", (req, res) => {
    res.json({
        message: "The Cozy Corner backend is working!"
    });
});

// Test MySQL database connection
app.get("/api/db-test", async (req, res) => {
    try {
        await db.query("SELECT 1");

        res.json({
            message: "MySQL database connected successfully!"
        });

    } catch (error) {
        console.error("Database connection error:", error.message);

        res.status(500).json({
            message: "Database connection failed."
        });
    }
});

// Start server
// Get all customer reservations
app.get("/api/bookings", async (req, res) => {
    try {
        const [bookings] = await db.query(
            "SELECT * FROM reservations ORDER BY created_at DESC"
        );

        res.json(bookings);

    } catch (error) {
        console.error("Fetch bookings error:", error.message);

        res.status(500).json({
            message: "Could not fetch reservations."
        });
    }
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
// Save a customer reservation
app.post("/api/bookings", async (req, res) => {
    console.log("Booking request received!");
    try {
        const {
            customer_name,
            email,
            booking_date,
            booking_time,
            guests,
            seating,
            birthday,
            notes
        } = req.body;

        const sql = `
            INSERT INTO reservations
            (customer_name, email, booking_date, booking_time,
             guests, seating, birthday, notes)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `;

        await db.query(sql, [
            customer_name,
            email,
            booking_date,
            booking_time,
            guests,
            seating || null,
            birthday ? 1 : 0,
            notes || null
        ]);

        res.status(201).json({
            message: "Reservation saved successfully!"
        });

    } catch (error) {
        console.error("Booking error:", error.message);

        res.status(500).json({
            message: "Could not save reservation."
        });
    }
});