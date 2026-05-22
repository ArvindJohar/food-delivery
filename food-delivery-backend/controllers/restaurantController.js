import Restaurant from "../models/Restaurant.js";

// create restaurant
export const createRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.create(req.body);
    res.json(restaurant);
  } catch (err) {
    console.log("CREATE RESTAURANT ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
};

// get all restaurants
export const getRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find();
    res.json(restaurants);
  } catch (err) {
    console.log("GET RESTAURANTS ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
};

// get single restaurant
export const getRestaurantById = async (req, res) => {
  try {
    const restaurant = await Restaurant.findById(req.params.id);

    if (!restaurant) {
      return res.status(404).json({ msg: "Restaurant not found" });
    }

    res.json(restaurant);
  } catch (err) {
    console.log("GET RESTAURANT BY ID ERROR:", err);
    res.status(500).json({ msg: err.message });
  }
};