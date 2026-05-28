import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from "../pages/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage.jsx";
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Ruta por defecto que manda al login */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Rutas principales */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        
        {/* Ruta para manejar páginas no encontradas (404) */}
        <Route path="*" element={<div style={{ padding: '20px' }}>404 - Página no encontrada</div>} />
      </Routes>
    </BrowserRouter>
  );
}