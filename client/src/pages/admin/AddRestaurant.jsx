import { useState } from "react";
import api from "../../services/api";

export default function AddRestaurant() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/restaurants", {
        name,
        image,
        cuisine,
        deliveryTime
      });

      alert("Restaurant added successfully 🎉");

      // clear form
      setName("");
      setImage("");
      setCuisine("");
      setDeliveryTime("");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Failed to add restaurant");
    }
  };

  return (
    <div className="container">
      <h1 style={{ fontSize: "24px", marginBottom: "20px" }}>
        Add Restaurant 🍽️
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
        <input
          placeholder="Restaurant Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Cuisine"
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Delivery Time (e.g. 30 mins)"
          value={deliveryTime}
          onChange={(e) => setDeliveryTime(e.target.value)}
          style={inputStyle}
        />

        <button type="submit" style={buttonStyle}>
          Add Restaurant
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
  background: "#22c55e",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};