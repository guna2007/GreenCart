import User from "../models/User.js";

// Update cart cartData : /api/cart/update

export const updateCart = async (req, res) => {
  try {
    const { cartItems } = req.body;
    const userId = req.userId;
    if (!userId) {
      return res
        .status(401)
        .json({ success: false, message: "user not authorized" });
    }
    await User.findByIdAndUpdate(userId, { cartItems });
    res.status(200).json({ success: true, message: "cart updated" });
  } catch (err) {
    console.log(err.message);
    res.status(400).json({ message: err.message });
  }
};
