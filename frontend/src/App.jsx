import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import PlayerBar from "./components/PlayerBar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <div className="flex flex-col h-screen bg-gray-950 text-gray-100">
      {/* Top Layout */}
      <Router>
      <Navbar />  {/* Added Navbar */}
      <Routes>
        <Route path="/" element={<h1 className="p-6">Welcome to Airbnb Clone</h1>} />
        <Route path="/listings" element={<h1 className="p-6">Listings Page</h1>} />
        <Route path="/about" element={<h1 className="p-6">About Us</h1>} />
        <Route path="/contact" element={<h1 className="p-6">Contact Page</h1>} />
      </Routes>
    </Router>
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <MainContent />
      </div>

      {/* Bottom Player Bar */}
      <PlayerBar />
    </div>
  );
}

export default App;

