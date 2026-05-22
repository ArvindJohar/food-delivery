import { useEffect, useState } from "react";
import api from "../../services/api";

export default function AddFood() {
  const [restaurants, setRestaurants] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [restaurant, setRestaurant] = useState("");

  // load restaurants
  useEffect(() => {
    api.get("/restaurants")
      .then(res => setRestaurants(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/food", {
        name,
        price,
        image,
        restaurant
      });

      alert("Food added successfully 🎉");

      setName("");
      setPrice("");
      setImage("");
      setRestaurant("");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Failed to add food");
    }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Add Food 🍔
      </h1>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "500px"
        }}
      >

        {/* FOOD NAME */}
        <input
          placeholder="Food Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        {/* PRICE */}
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={inputStyle}
        />

        {/* IMAGE */}
        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={inputStyle}
        />

        {/* RESTAURANT SELECT */}
        <select
          value={restaurant}
          onChange={(e) => setRestaurant(e.target.value)}
          style={inputStyle}
        >
          <option value="">Select Restaurant</option>
          {restaurants.map(r => (
            <option key={r._id} value={r._id}>
              {r.name}
            </option>
          ))}
        </select>

        <button type="submit" style={buttonStyle}>
          Add Food
        </button>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  border: "1px solid #ddd",
  borderRadius: "6px",
  outline: "none"
};

const buttonStyle = {
  width: "100%",
  padding: "10px",
  background: "#f97316",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};