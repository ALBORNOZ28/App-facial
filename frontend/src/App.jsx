import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/Login';
import DashboardLayout from './pages/DashboardLayout';
import DashboardPage from './pages/Dashboard';
import PersonasPage from './pages/Personas';
import ReconocimientoPage from './pages/Reconocimiento';

function App() {
  // Se simula que el usuario está autenticado para ver el dashboard.
  // Cambia a `false` para probar la redirección al login.
  const isAuthenticated = true; 

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route 
        path="/"
        element={
          isAuthenticated ? <DashboardLayout /> : <Navigate to="/login" />
        }
      >
        {/* Las rutas anidadas se renderizarán en el Outlet de DashboardLayout */}
        <Route index element={<Navigate to="dashboard" />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="personas" element={<PersonasPage />} />
        <Route path="reconocimiento" element={<ReconocimientoPage />} />
      </Route>
      {/* Redirección para cualquier otra ruta no encontrada */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
