const Cart = require("../models/Cart");

// Add to Cart
exports.addToCart = async (req, res) => {
  try {

    const { userId, productId, quantity } = req.body;

    const cartItem = new Cart({
      user: userId,
      product: productId,
      quantity
    });

    await cartItem.save();

    res.status(201).json({
      message: "Product added to cart",
      cartItem
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Get user's cart
exports.getCart = async (req, res) => {
  try {

    const { userId } = req.params;

    const cartItems = await Cart.find({ user: userId })
      .populate("product");

    res.status(200).json({
      cartItems
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// Remove item from cart
exports.removeFromCart = async (req, res) => {
  try {

    const { cartItemId } = req.params;

    await Cart.findByIdAndDelete(cartItemId);

    res.status(200).json({
      message: "Item removed from cart"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};