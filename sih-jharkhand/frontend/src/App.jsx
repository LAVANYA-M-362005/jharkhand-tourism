// src/App.jsx

import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DestinationPage from './pages/Destination';
import Marketplace from './pages/Marketplace';
import ListingForm from './pages/ListingForm';
import Itinerary from './pages/Itinerary';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import Profile from './pages/Profile';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './pages/Chatbot';


export default function App() {
  return (
    <div className="app">
      <Header />
      <main style={{ padding: '20px 24px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/destinations/:id" element={<DestinationPage />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/listing/new" element={<ListingForm />} />
          <Route path="/itinerary" element={<Itinerary />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/chat" element={<Chatbot />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}