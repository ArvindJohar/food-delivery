import { useEffect, useState } from "react";
import api from "../../services/api";

export default function ManageFood() {
  const [foods, setFoods] = useState([]);

  const fetchFoods = async () => {
    const res = await api.get("/food");
    setFoods(res.data);
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const deleteFood = async (id) => {
  try {
    const token = localStorage.getItem("token");

    await api.delete(`/food/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    alert("Deleted");
    fetchFoods();
  } catch (err) {
    console.log("DELETE ERROR:", err.response?.data || err.message);
    alert(err.response?.data?.msg || "Delete failed");
  }
};

  const editFood = async (food) => {
    const newName = prompt("New name", food.name);
    const newPrice = prompt("New price", food.price);

    if (!newName || !newPrice) return;

    try {
      await api.put(`/food/${food._id}`, {
        name: newName,
        price: newPrice
      });

      alert("Updated");
      fetchFoods();
    } catch (err) {
        console.log("UPDATE ERROR:", err.response?.data || err.message);
        alert(err.response?.data?.msg || "Update failed");
    }
  };

  return (
    <div className="container">
      <h1>Manage Food 🍔</h1>

      <div className="grid">
        {foods.map(food => (
          <div key={food._id} className="card">
            <img src={food.image} alt="" />
            <div className="card-body">
              <h3>{food.name}</h3>
              <p>₹{food.price}</p>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  className="btn-primary"
                  onClick={() => editFood(food)}
                >
                  Edit
                </button>

                <button
                  className="btn-danger"
                  onClick={() => deleteFood(food._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}