import { useState } from 'react'
import Login from './Componets/auth/Login'

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './Componets/auth/Signup';
import CustomerPage from './Componets/auth/CustomerPage';
import Layout from './Componets/layout/Layout';
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true); // Update authentication state
  };

  const handleLogout = () => {
    setIsAuthenticated(false); // Update authentication state
  };

  const ProtectedRoute = ({ children }) => {
    return isAuthenticated ? children : <Navigate to="/login" />;
  };

  return (

    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup />} />
         <Route element={<Layout />}>
          <Route 
            path="/customerpage" 
            element={
              <ProtectedRoute>
                <CustomerPage onLogout={handleLogout} />
              </ProtectedRoute>
            } 
          />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

