const Car = require("../models/Car");

exports.getAllCars = async (req, res) => {
  const cars = await Car.findAll();
  res.json(cars);
};

exports.addCar = async (req, res) => {
  const { brand, model, year, price, image } = req.body;
  const newCar = await Car.create({ brand, model, year, price, image });
  res.status(201).json(newCar);
};
