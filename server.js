
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

// Import Coffee Model
const Coffee = require("./models/coffeeModel");

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB Connected Successfully");

        // Insert initial coffee items if database is empty
        const count = await Coffee.countDocuments();

        if (count === 0) {
            await Coffee.insertMany([
                { name: "Espresso", votes: 0 },
                { name: "Cappuccino", votes: 0 },
                { name: "Latte", votes: 0 },
                { name: "Americano", votes: 0 },
                { name: "Mocha", votes: 0 },
                { name: "Cold Coffee", votes: 0 }
            ]);

            console.log("Coffee items added successfully");
        }
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error);
    });

// Get all coffee items
app.get("/api/coffees", async (req, res) => {
    try {
        const coffees = await Coffee.find();
        res.status(200).json(coffees);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch coffee items",
            error: error.message
        });
    }
});

// Vote for a coffee
app.post("/api/coffees/:id/vote", async (req, res) => {
    try {
        const coffee = await Coffee.findByIdAndUpdate(
            req.params.id,
            { $inc: { votes: 1 } },
            { new: true }
        );

        if (!coffee) {
            return res.status(404).json({
                message: "Coffee not found"
            });
        }

        res.status(200).json(coffee);

    } catch (error) {
        res.status(500).json({
            message: "Voting failed",
            error: error.message
        });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
