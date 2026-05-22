import Order from "../models/Order.js";
import Food from "../models/Food.js";
// place order
export const placeOrder = async (req, res) => {
  try {
    const { items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ msg: "No items in order" });
    }

    let totalAmount = 0;

    // validate + calculate price from DB
    for (const item of items) {
      const food = await Food.findById(item.food);

      if (!food) {
        return res.status(404).json({
          msg: `Food not found: ${item.food}`
        });
      }

      totalAmount += food.price * item.quantity;
    }

    const order = await Order.create({
      user: req.user.id,
      items,
      totalAmount
    });

    res.json(order);

  } catch (err) {
    res.status(500).json(err);
  }
};

// get user orders
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.food")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
};

// update order status (admin use later)
export const updateStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) return res.status(404).json({ msg: "Order not found" });

    order.status = req.body.status;
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json(err);
  }
};