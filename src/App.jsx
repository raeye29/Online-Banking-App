import { useState } from "react";
import Login from "./Componets/auth/Login";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Signup from "./Componets/auth/Signup";
import CustomerPage from "./Componets/auth/CustomerPage";
import Layout from "./Componets/layout/Layout";
import TransferMoney from "./Componets/payments/TransferMoney";
import Transactions from "./Componets/transactions/TransactionHistory";
import { DataProvider } from "./Componets/DataContext";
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
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Signup />} />

          {/* All protected routes inside Layout */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
            <Route path="customerpage" element={<CustomerPage />} />
            <Route path="transfer" element={<TransferMoney />} />
            <Route path="transactions" element={<Transactions />} />
            <Route index element={<Navigate to="/customerpage" />} />
          </Route>

          {/* Catch-all route */}
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
