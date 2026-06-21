const jwt = require('jsonwebtoken');
const prisma = require('../prisma/client');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@mangalam.lk';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

const toPublicUser = (user) => {
  const { password, ...rest } = user;
  return { ...rest, _id: user.id };
};

const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      const token = jwt.sign({ id: 'admin', role: 'admin' }, process.env.SECRET, { expiresIn: '3d' });
      res.status(200).json({ name: 'Admin', email: ADMIN_EMAIL, token });
    } else {
      res.status(401).json({ error: 'Invalid admin credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Server error during login' });
  }
};

const verifyAdmin = async (req, res) => {
  res.status(200).json({ message: 'Admin token is valid' });
};

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({ orderBy: { createdAt: 'desc' } });
    res.status(200).json(users.map(toPublicUser));
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching users' });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(toPublicUser(user));
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching user' });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { password, ...updates } = req.body;

    const updatedUser = await prisma.user.update({ where: { id }, data: updates });
    res.status(200).json(toPublicUser(updatedUser));
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: 'User not found' });
    res.status(500).json({ error: 'Server error while updating user' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.user.delete({ where: { id } });
    res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: 'User not found' });
    res.status(500).json({ error: 'Server error while deleting user' });
  }
};

module.exports = { adminLogin, verifyAdmin, getAllUsers, getUserById, updateUser, deleteUser };
