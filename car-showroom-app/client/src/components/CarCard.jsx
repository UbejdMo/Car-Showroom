function CarCard({ car }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden w-full max-w-sm">
      <img
        src={car.image_url}
        alt={car.model}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-xl font-bold text-gray-800">
          {car.brand} {car.model}
        </h2>
        <p className="text-gray-600 mt-2">{car.description}</p>
        <p className="text-gray-900 font-semibold mt-2">{car.price} €</p>
        <p className="text-gray-900 font-semibold mt-2">{car.horsepower}</p>
      </div>
    </div>
  );
}

export default CarCard;
