import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import CarList from "./components/CarList"; // Import CarList component
import AddCar from "./components/AddCar"; // Import AddCar component
import EditCar from "./components/EditCar"; // Import EditCar component
import "./index.css"; // Import your custom styles
import Chatbot from "./components/Chatbot";
import "./styles/animations.css";

const App = () => {
  return (
    <Router>
      <div>
        {/* Hero Section */}
        <section className="relative w-full h-96 bg-blue-600 text-white flex items-center justify-center">
          <div className="absolute inset-0 bg-black opacity-50"></div>
          <div className="relative z-10 text-center">
            <h1 className="text-5xl font-bold mb-4">
              Welcome to Our Car Showroom
            </h1>
            <p className="text-xl mb-6">
              Explore our exclusive collection of luxury cars
            </p>
          </div>
        </section>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<CarList />} /> {/* Car List Page */}
          <Route path="/add" element={<AddCar />} /> {/* Add Car Page */}
          <Route path="/edit/:id" element={<EditCar />} /> {/* Edit Car Page */}
        </Routes>
      </div>
      <Chatbot />
    </Router>
  );
};

export default App;
