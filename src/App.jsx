import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Dashboard from "./pages/Dashboard";
import CustomerList from "./pages/CustomerList";
import AddCustomer from "./pages/AddCustomer";
import Login from "./pages/Login";
import PrivateRoute from "./components/PrivateRoute";
import "./App.css";

function App() {
  const isAdmin = localStorage.getItem("role") === "admin";
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/*" element={
          <PrivateRoute>
            <div className="app-wrapper">
              <Navbar />
              <div className="container">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/customers" element={<CustomerList />} />
                  <Route path="/add" element={isAdmin ? <AddCustomer /> : <Navigate to="/" replace />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}

export default App;
