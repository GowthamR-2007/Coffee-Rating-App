
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const Coffee = require("./models/Coffee");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB Connected Successfully");

        // Add initial coffee items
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
    .catch(err => {
        console.log("MongoDB Error:", err);
    });

// Get all coffees
app.get("/api/coffees", async (req, res) => {
    try {
        const coffees = await Coffee.find();
        res.json(coffees);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Vote for coffee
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

        res.json(coffee);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
