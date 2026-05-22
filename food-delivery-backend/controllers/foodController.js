import Food from "../models/Food.js";

// add food item to a restaurant
export const addFood = async (req, res) => {
  try {
    const food = await Food.create(req.body);
    res.json(food);
  } catch (err) {
    res.status(500).json(err);
  }
};

// get all food items (menu)
export const getAllFood = async (req, res) => {
  try {
    const foods = await Food.find().populate("restaurant");
    res.json(foods);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(food);
  } catch (err) {
    res.status(500).json(err);
  }
};

export const deleteFood = async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ msg: "Food deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
};

// get food items of a specific restaurant
export const getFoodByRestaurant = async (req, res) => {
  try {
    const foods = await Food.find({ restaurant: req.params.id });
    res.json(foods);
  } catch (err) {
    res.status(500).json(err);
  }
};