import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Restaurant from "./pages/Restaurant";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import AddRestaurant from "./pages/admin/AddRestaurant";
import AddFood from "./pages/admin/AddFood";
import ManageFood from "./pages/admin/ManageFood";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/add-food"
          element={
            <AdminRoute>
              <AddFood />
            </AdminRoute>
          }
        />
        <Route
          path="/admin/manage-food"
          element={
            <AdminRoute>
              <ManageFood />
            </AdminRoute>
          }
        />
        <Route path="/" element={<Home />} />
        <Route path="/restaurant/:id" element={<Restaurant />} />

        <Route path="/cart" element={
          <ProtectedRoute>
            <Cart />
          </ProtectedRoute>
        } />
        <Route
          path="/admin/add-restaurant"
          element={
            <AdminRoute>
              <AddRestaurant />
            </AdminRoute>
          }
        />
        <Route path="/login" element={<Login />} />

        <Route path="/orders" element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        } />
      </Routes>
    </>
  );
}

export default App;