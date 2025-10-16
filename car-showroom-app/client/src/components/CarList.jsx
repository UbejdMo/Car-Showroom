import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom"; // Import Link for navigation
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

const CarList = () => {
  const [cars, setCars] = useState([]);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/cars");
        setCars(response.data);
      } catch (error) {
        console.error("Error fetching cars:", error);
      }
    };
    fetchCars();
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/cars/${id}`);
      setCars(cars.filter((car) => car.id !== id));
    } catch (err) {
      console.error("Error deleting car:", err);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">
        Our Car Collection
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white shadow-lg rounded-lg overflow-hidden transform transition-transform hover:scale-105 duration-300"
          >
            <img
              src={`http://localhost:5000${car.image}`}
              alt={car.model}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold text-gray-800">
                {car.brand} {car.model}
              </h2>
              <p className="text-gray-600">Year: {car.year}</p>
              <p className="text-gray-600">Price: ${car.price}</p>
              <p className="text-gray-600">Power: {car.horsepower}HP</p>

              <Link
                to={`/edit/${car.id}`} // Navigate to the edit page
                className="mt-4 inline-block bg-blue-600 text-white py-2 px-4 rounded-full"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(car.id)}
                className="mt-4 ml-2 inline-block bg-red-600 text-white py-2 px-4 rounded-full cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        <div className="text-center mt-8">
          <Link
            to="/add" // Navigate to the add car page
            className="inline-block bg-blue-200 text-white py-4 px-8 rounded-full text-3xl flex items-center justify-center hover:bg-blue-300 transition-all"
          >
            <FontAwesomeIcon
              icon={faPlus}
              className="text-blue-800 text-4xl mr-2"
            />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarList;
