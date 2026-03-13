const Order = require("../models/Order");
const Cart = require("../models/Cart");
const sendEmail = require("../utils/sendEmail");
const User = require("../models/User");
// Place Order
exports.placeOrder = async (req, res) => {
  try {

    const { userId } = req.body;

    // find cart items
    const cartItems = await Cart.find({ user: userId }).populate("product");

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalPrice = 0;

    const products = cartItems.map(item => {

      totalPrice += item.product.price * item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity
      };

    });

    // create order
    const order = new Order({
      user: userId,
      products,
      totalPrice
    });
await order.save();

// get user email
const user = await User.findById(userId);

// send email confirmation
await sendEmail(
  user.email,
  "Order Confirmation",
  `Your order has been placed successfully.
Total Price: ₹${totalPrice}
Status: Processing`
);

// clear cart
await Cart.deleteMany({ user: userId });

res.status(201).json({
  message: "Order placed successfully",
  order
});

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Get user orders
exports.getUserOrders = async (req, res) => {
  try {

    const { userId } = req.params;

    const orders = await Order.find({ user: userId })
      .populate("products.product");

    res.status(200).json({
      orders
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};