const prisma = require('../prisma/client');

const VENDOR_SELECT = {
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  businessName: true,
  serviceCategory: true,
  basePrice: true,
  description: true,
  location: true,
  portfolioImages: true,
  isVerified: true,
  services: true,
};

// GET /api/vendors — public, list all active vendors
const getAllVendors = async (req, res) => {
  try {
    const { category } = req.query;
    const vendors = await prisma.user.findMany({
      where: {
        role: 'vendor',
        isActive: true,
        ...(category ? { serviceCategory: category } : {}),
      },
      select: VENDOR_SELECT,
    });
    res.json(vendors.map((v) => ({ ...v, _id: v.id })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/vendors/me — vendor's own full profile (protected)
const getMyProfile = async (req, res) => {
  try {
    const vendor = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: VENDOR_SELECT,
    });
    if (!vendor) return res.status(404).json({ error: 'Vendor not found' });
    res.json({ ...vendor, _id: vendor.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/vendors/me — update vendor business profile (protected)
const updateVendorProfile = async (req, res) => {
  try {
    const { businessName, serviceCategory, basePrice, description, location, portfolioImages } = req.body;
    const updated = await prisma.user.update({
      where: { id: req.user.id },
      data: {
        businessName,
        serviceCategory,
        basePrice: basePrice !== undefined ? parseFloat(basePrice) : undefined,
        description,
        location,
        portfolioImages: Array.isArray(portfolioImages) ? portfolioImages : undefined,
      },
      select: VENDOR_SELECT,
    });
    res.json({ ...updated, _id: updated.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/vendors/:id — public, single vendor profile
const getVendorById = async (req, res) => {
  try {
    const vendor = await prisma.user.findUnique({
      where: { id: req.params.id },
      select: VENDOR_SELECT,
    });
    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ error: 'Vendor not found' });
    }
    res.json({ ...vendor, _id: vendor.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/vendors/services — add a service package (protected)
const addService = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    if (!name || price === undefined || !category) {
      return res.status(400).json({ error: 'name, price, and category are required' });
    }
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      return res.status(400).json({ error: 'price must be a non-negative number' });
    }
    const service = await prisma.vendorService.create({
      data: { userId: req.user.id, name, description, price: parsedPrice, category },
    });
    res.status(201).json({ ...service, _id: service.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/vendors/services/:id — delete a service (protected, owner only)
const deleteService = async (req, res) => {
  try {
    const service = await prisma.vendorService.findUnique({ where: { id: req.params.id } });
    if (!service) return res.status(404).json({ error: 'Service not found' });
    if (service.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });
    await prisma.vendorService.delete({ where: { id: req.params.id } });
    res.json({ message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getAllVendors, getMyProfile, updateVendorProfile, getVendorById, addService, deleteService };
