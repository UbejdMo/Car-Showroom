import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditCar = () => {
  const { id } = useParams(); // Extract the car ID from the URL
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    horsepower: "",
    image: "",
    carImage: null,
  });

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/cars/${id}`
        );
        const { brand, model, year, price, horsepower, image } = response.data;
        setFormData({
          brand,
          model,
          year,
          price,
          horsepower,
          image,
          carImage: null,
        });
      } catch (error) {
        console.error("Error fetching car:", error);
      }
    };

    fetchCar();
  }, [id]); // Re-run effect if 'id' changes

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      carImage: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("brand", formData.brand);
    form.append("model", formData.model);
    form.append("year", formData.year);
    form.append("price", formData.price);
    form.append("horsepower", formData.horsepower);
    if (formData.carImage) {
      form.append("carImage", formData.carImage);
    }

    try {
      await axios.put(`http://localhost:5000/api/cars/${id}`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate("/"); // Redirect to home after update
    } catch (err) {
      console.error("Error updating car:", err);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-8">Edit Car</h1>

      <form onSubmit={handleSubmit} className="max-w-md mx-auto">
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleInputChange}
          placeholder="Brand"
          className="p-2 border rounded mb-4 w-full"
        />
        <input
          type="text"
          name="model"
          value={formData.model}
          onChange={handleInputChange}
          placeholder="Model"
          className="p-2 border rounded mb-4 w-full"
        />
        <input
          type="number"
          name="year"
          value={formData.year}
          onChange={handleInputChange}
          placeholder="Year"
          className="p-2 border rounded mb-4 w-full"
        />
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleInputChange}
          placeholder="Price"
          className="p-2 border rounded mb-4 w-full"
        />
        <input
          type="number"
          name="horsepower"
          value={formData.horsepower}
          onChange={handleInputChange}
          placeholder="Horsepower"
          className="p-2 border rounded mb-4 w-full"
        />
        {formData.image && (
          <div className="mb-4">
            <p className="text-gray-600 mb-1">Current Image:</p>
            <img
              src={`http://localhost:5000${formData.image}`}
              alt="Car"
              className="w-full h-64 object-cover rounded"
            />
          </div>
        )}
        <input
          type="file"
          name="carImage"
          onChange={handleImageChange}
          className="p-2 mb-4 w-full"
        />
        <button
          type="submit"
          className="bg-green-600 text-white py-2 px-4 rounded-full w-full cursor-pointer"
        >
          Update Car
        </button>
        <button
          type="button"
          onClick={() => navigate("/")}
          className="mt-4 bg-gray-500 text-white py-2 px-4 rounded-full w-full cursor-pointer"
        >
          Cancel
        </button>
      </form>
    </div>
  );
};

export default EditCar;
