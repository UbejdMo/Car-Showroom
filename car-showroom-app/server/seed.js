// server/seed.js
const sequelize = require("./config/db");
const Car = require("./models/Car");

const seedCars = async () => {
  try {
    await sequelize.sync({ force: true }); // Drops and recreates tables

    await Car.bulkCreate([
      // BMW
      {
        brand: "BMW",
        model: "M3",
        year: 2022,
        horsepower: 473,
        price: 69999.99,
        image:
          "https://cdn.pixabay.com/photo/2021/03/16/13/26/bmw-6099227_1280.jpg",
      },
      {
        brand: "BMW",
        model: "M4 Competition",
        year: 2023,
        horsepower: 503,
        price: 78800.0,
        image:
          "https://cdn.pixabay.com/photo/2021/09/17/21/18/bmw-6634555_1280.jpg",
      },
      {
        brand: "BMW",
        model: "i8",
        year: 2020,
        horsepower: 369,
        price: 147500.0,
        image:
          "https://cdn.pixabay.com/photo/2019/10/02/09/51/bmw-i8-4519615_1280.jpg",
      },

      // Mercedes-Benz
      {
        brand: "Mercedes-Benz",
        model: "C63 AMG",
        year: 2021,
        horsepower: 503,
        price: 75999.99,
        image:
          "https://cdn.pixabay.com/photo/2017/10/02/13/56/mercedes-benz-2815384_1280.jpg",
      },
      {
        brand: "Mercedes-Benz",
        model: "S-Class Coupe",
        year: 2020,
        horsepower: 463,
        price: 130000.0,
        image:
          "https://cdn.pixabay.com/photo/2020/05/31/13/38/mercedes-benz-5242729_1280.jpg",
      },
      {
        brand: "Mercedes-Benz",
        model: "G-Class G63",
        year: 2022,
        horsepower: 577,
        price: 179000.0,
        image:
          "https://cdn.pixabay.com/photo/2021/08/07/20/25/mercedes-6528226_1280.jpg",
      },

      // Audi
      {
        brand: "Audi",
        model: "RS5",
        year: 2022,
        horsepower: 444,
        price: 72999.99,
        image:
          "https://cdn.pixabay.com/photo/2020/06/18/17/44/audi-5312947_1280.jpg",
      },
      {
        brand: "Audi",
        model: "R8 V10",
        year: 2020,
        horsepower: 602,
        price: 169900.0,
        image:
          "https://cdn.pixabay.com/photo/2017/07/16/10/33/audi-2502062_1280.jpg",
      },
      {
        brand: "Audi",
        model: "A7 Sportback",
        year: 2021,
        horsepower: 335,
        price: 69900.0,
        image:
          "https://cdn.pixabay.com/photo/2020/06/23/06/06/audi-5332739_1280.jpg",
      },
    ]);

    console.log("✅ Cars seeded!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding error:", err);
    process.exit(1);
  }
};

seedCars();
