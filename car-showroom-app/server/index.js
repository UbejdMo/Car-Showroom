const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const sequelize = require("./config/db");
const Car = require("./models/Car");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Set up multer for image uploading
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Sync DB and start server
sequelize
  .sync()
  .then(() => {
    console.log("✅ MySQL Connected & Tables Created");
    app.listen(5000, () => {
      console.log("🚀 Server running on http://localhost:5000");
    });
  })
  .catch((err) => {
    console.error("❌ DB Error:", err);
  });

// Endpoint to get all cars
app.get("/api/cars", async (req, res) => {
  try {
    const cars = await Car.findAll();
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cars" });
  }
});
// Get a single car by ID
app.get("/api/cars/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const car = await Car.findByPk(id);

    if (!car) {
      return res.status(404).json({ error: "Car not found" });
    }

    res.json(car);
  } catch (err) {
    console.error("Error fetching car by ID:", err);
    res.status(500).json({ error: "Failed to fetch car" });
  }
});

app.post("/api/cars", upload.single("carImage"), async (req, res) => {
  try {
    const { brand, model, year, price, horsepower } = req.body;

    // Check if all required fields are provided
    if (!horsepower) {
      return res.status(400).json({ error: "Horsepower is required!" });
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    const newCar = await Car.create({
      brand,
      model,
      year,
      price,
      horsepower,
      image: imageUrl,
    });

    res.status(201).json(newCar);
  } catch (err) {
    // If it's a validation error from Sequelize
    if (err.name === "SequelizeValidationError") {
      return res
        .status(400)
        .json({ error: err.errors.map((e) => e.message).join(", ") });
    }
    res.status(500).json({ error: "Failed to create car" });
  }
});

// Endpoint to update a car
app.put("/api/cars/:id", upload.single("carImage"), async (req, res) => {
  try {
    const { id } = req.params;
    const { brand, model, year, price } = req.body;
    let imageUrl = req.body.image;

    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const car = await Car.findByPk(id);

    if (!car) {
      return res.status(404).json({ error: "Car not found" });
    }

    car.brand = brand || car.brand;
    car.model = model || car.model;
    car.year = year || car.year;
    car.price = price || car.price;
    car.image = imageUrl || car.image;

    await car.save();
    res.json(car);
  } catch (err) {
    res.status(500).json({ error: "Failed to update car" });
  }
});

// Endpoint to delete a car
app.delete("/api/cars/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const car = await Car.findByPk(id);

    if (!car) {
      return res.status(404).json({ error: "Car not found" });
    }

    await car.destroy();
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: "Failed to delete car" });
  }
});

// Serve static files (images) from the 'uploads' folder
app.use("/uploads", express.static("uploads"));
