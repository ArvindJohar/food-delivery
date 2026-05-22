import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";

export default function Restaurant() {
  const { id } = useParams();
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    api.get(`/food/restaurant/${id}`).then(res => {
      setFoods(res.data);
    });
  }, [id]);

  const addToCart = (item) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const index = cart.findIndex(i => i._id === item._id);

    if (index !== -1) cart[index].quantity += 1;
    else cart.push({ ...item, quantity: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
  };

  return (
    <div className="food-container">

      <h1 className="food-title">Menu 🍔</h1>

      {foods?.length > 0 ? (
        <div className="food-grid">

          {foods.map(f => (
            <div key={f._id} className="food-card">

              <img src={f.image} alt={f.name} />

              <div className="food-info">

                <h3>{f.name}</h3>
                <p>{f.description}</p>

                <div className="food-price">
                  ₹{f.price}
                </div>

                <button
                  className="add-btn"
                  onClick={() => addToCart(f)}
                >
                  Add to Cart
                </button>

              </div>

            </div>
          ))}

        </div>
      ) : (
        <p className="food-container">No food available for this restaurant</p>
      )}

    </div>
  );
}