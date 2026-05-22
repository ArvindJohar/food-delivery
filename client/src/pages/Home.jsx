import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    api.get("/restaurants").then(res => setRestaurants(res.data));
  }, []);

  return (
  <div className="container">

    <h1 style={{ marginBottom: "20px", textAlign: "center" }}>
      Restaurants 🍽️
    </h1>

    <div className="grid">

      {restaurants.map(r => (
        <Link key={r._id} to={`/restaurant/${r._id}`}>

          <div className="card">

            <div className="card-body">
              <h3>{r.name}</h3>
              <p>{r.cuisine}</p>
            </div>

          </div>

        </Link>
      ))}

    </div>

  </div>
);
}