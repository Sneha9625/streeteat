const User = require('../models/User');

exports.getDiscountStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('freeFirstOrder');

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json({ freeFirstOrder: user.freeFirstOrder });
  } catch (error) {
    console.error('Get discount status error', error);
    return res.status(500).json({ message: 'Server error fetching discount status.' });
  }
};

exports.setDiscountStatus = async (req, res) => {
  try {
    const { freeFirstOrder } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { freeFirstOrder: Boolean(freeFirstOrder) },
      { new: true, select: 'freeFirstOrder' }
    );

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    return res.json({ freeFirstOrder: user.freeFirstOrder });
  } catch (error) {
    console.error('Set discount status error', error);
    return res.status(500).json({ message: 'Server error updating discount status.' });
  }
};
