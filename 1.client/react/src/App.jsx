import { Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

import MainLayout from "./components/layout/MainLayout";

// Public Pages
import Home from "./pages/public/Home";
import AboutUs from "./pages/public/AboutUs";
import Services from "./pages/public/Services";
import Contact from "./pages/public/Contact";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Dashboard Pages
import Dashboard from "./pages/dashboard/Dashboard";
import Marketplace from "./pages/dashboard/Marketplace";
import Profile from "./pages/dashboard/Profile";
import MyProducts from "./pages/dashboard/MyProducts";
import AddProduct from "./pages/dashboard/AddProduct";
import { getFarmerProfile, subscribeToFarmerData } from "./utils/farmerStore";

function App() {
  const [currentUser, setCurrentUser] = useState(() => getFarmerProfile());

  useEffect(() => subscribeToFarmerData(() => setCurrentUser(getFarmerProfile())), []);

  return (
    <MainLayout user={currentUser}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<Marketplace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/my-products" element={<MyProducts />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </MainLayout>
  );
}

export default App;