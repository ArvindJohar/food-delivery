import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="container">
      <h1 style={{ fontSize: "28px", marginBottom: "20px" }}>
        Admin Panel ⚙️
      </h1>

      <div className="grid">

        <Link to="/admin/add-restaurant">
          <div className="card">
            <div className="card-body">
              <h2>Add Restaurant 🍽️</h2>
              <p>Create new restaurant entries</p>
            </div>
          </div>
        </Link>

        <Link to="/admin/add-food">
          <div className="card">
            <div className="card-body">
              <h2>Add Food 🍔</h2>
              <p>Add dishes to restaurants</p>
            </div>
          </div>
        </Link>

        <Link to="/admin/manage-food">
            <div className="card">
                <div className="card-body">
                <h2>Manage Food 🍔</h2>
                <p>Edit or delete food items</p>
                </div>
            </div>
        </Link>
      </div>
    </div>
  );
}