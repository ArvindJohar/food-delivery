import api from "../services/api";
export default function Cart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const updateQuantity = (id, type) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart = cart.map(item => {
        if (item._id === id) {
        if (type === "inc") {
            item.quantity += 1;
        } else if (type === "dec") {
            item.quantity -= 1;
        }
        }
        return item;
    }).filter(item => item.quantity > 0); // remove if 0

    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.reload(); // simple refresh for now
};

  const placeOrder = async () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const orderItems = cart.map(item => ({
        food: item._id,
        quantity: item.quantity
    }));

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    try {
  const token = localStorage.getItem("token");

  await api.post(
    "/orders",
    {
      items: orderItems,
      totalAmount: total
    },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  alert("Order placed successfully 🎉");

  localStorage.removeItem("cart");
  window.location.reload();
    } catch (err) {
        console.log("ORDER ERROR:", err.response?.data || err.message);
        alert(err.response?.data?.msg || "Order failed");
    }
};

const btnStyle = {
  width: "30px",
  height: "30px",
  borderRadius: "6px",
  border: "1px solid #ddd",
  background: "white",
  cursor: "pointer",
  fontSize: "18px"
};

  return (
  <div className="cart-container">

    <h1 className="cart-title">Cart 🛒</h1>

    {cart.length === 0 ? (
      <p>Your cart is empty</p>
    ) : (
      cart.map(item => (
        <div key={item._id} className="cart-item">

          <div>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>

          {/* QUANTITY CONTROLS */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

            <button
              onClick={() => updateQuantity(item._id, "dec")}
              style={btnStyle}
            >
              -
            </button>

            <span style={{ fontSize: "16px" }}>
              {item.quantity}
            </span>

            <button
              onClick={() => updateQuantity(item._id, "inc")}
              style={btnStyle}
            >
              +
            </button>

          </div>

        </div>
      ))
    )}

    {/* TOTAL */}
    <div className="cart-total">
      Total: ₹{total}
    </div>

    {/* PLACE ORDER */}
    <button className="cart-btn" onClick={placeOrder}>
      Place Order
    </button>

  </div>
);
}