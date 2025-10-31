const Order = require('../models/Order');
const Vendor = require('../models/Vendor');

exports.createOrder = async (req, res) => {
  try {
    const { vendorId, items, discountApplied, guessedIngredients, discountPercentage } = req.body;

    if (!vendorId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Vendor and at least one item are required.' });
    }

    const vendor = await Vendor.findById(vendorId);
    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found.' });
    }

    const totalPrice = items.reduce((acc, item) => {
      if (!item.price || !item.quantity) {
        return acc;
      }
      return acc + item.price * item.quantity;
    }, 0);

    const order = await Order.create({
      user: req.user.id,
      vendor: vendorId,
      items,
      discountApplied: Boolean(discountApplied),
      guessedIngredients: Array.isArray(guessedIngredients) ? guessedIngredients : [],
      discountPercentage: typeof discountPercentage === 'number' ? discountPercentage : 0,
      totalPrice,
    });

    return res.status(201).json({ order });
  } catch (error) {
    console.error('Create order error', error);
    return res.status(500).json({ message: 'Server error creating order.' });
  }
};

exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate('vendor', 'name city state')
      .sort({ createdAt: -1 });

    return res.json({ orders });
  } catch (error) {
    console.error('Get user orders error', error);
    return res.status(500).json({ message: 'Server error fetching orders.' });
  }
};
