const Vendor = require('../models/Vendor');

exports.getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find();
    return res.json({ vendors });
  } catch (error) {
    console.error('Get vendors error', error);
    return res.status(500).json({ message: 'Server error fetching vendors.' });
  }
};

exports.getVendorById = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.vendorId);
    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found.' });
    }
    return res.json({ vendor });
  } catch (error) {
    console.error('Get vendor by id error', error);
    return res.status(500).json({ message: 'Server error fetching vendor.' });
  }
};

exports.addMenuItem = async (req, res) => {
  try {
    const { vendorId } = req.params;
    const vendor = await Vendor.findById(vendorId);

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found.' });
    }

    if (vendor.owner && vendor.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to modify this vendor.' });
    }

    vendor.menu.push(req.body);
    await vendor.save();

    return res.status(201).json({ menu: vendor.menu });
  } catch (error) {
    console.error('Add menu item error', error);
    return res.status(500).json({ message: 'Server error adding menu item.' });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const { vendorId, itemId } = req.params;
    const vendor = await Vendor.findById(vendorId);

    if (!vendor) {
      return res.status(404).json({ message: 'Vendor not found.' });
    }

    if (vendor.owner && vendor.owner.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to modify this vendor.' });
    }

    const menuItem = vendor.menu.id(itemId);

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found.' });
    }

    Object.assign(menuItem, req.body);
    await vendor.save();

    return res.json({ menu: vendor.menu });
  } catch (error) {
    console.error('Update menu item error', error);
    return res.status(500).json({ message: 'Server error updating menu item.' });
  }
};
