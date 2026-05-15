import Address from "../models/Address.js";

// Add address : /api/address/add

export const addAddress = async (req, res) => {
  try {
    const { address } = req.body;
    const userId = req.userId;
    if (!address) {
      return res.status(400).json({ message: "address is required" });
    }
    await Address.create({ ...address, userId });
    res
      .status(200)
      .json({ success: true, message: "address added successfully" });
  } catch (err) {
    console.log(err.message);
    res.status(400).json({ message: err.message });
  }
};

// Get Address : /api/address/get

export const getAddress = async (req, res) => {
  try {
    const userId = req.userId;
    const addresses = await Address.find({ userId });
    res.status(200).json({ success: true, addresses });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};
