const prisma = require('../prisma/client');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const validator = require('validator');

const createToken = (id) => {
  return jwt.sign({ _id: id }, process.env.SECRET, { expiresIn: '3d' });
};

const toPublicUser = (user) => {
  const { password, ...rest } = user;
  return { ...rest, _id: user.id };
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: 'User ID is required' });
    if (req.user.id !== id) return res.status(403).json({ error: 'Not authorized' });

    const { password, ...updates } = req.body;

    const updatedUser = await prisma.user.update({
      where: { id },
      data: updates,
    });

    res.status(200).json({
      message: 'Profile updated successfully',
      user: toPublicUser(updatedUser),
    });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ error: 'User not found' });
    res.status(500).json({ error: 'Server error while updating user' });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    if (!email || !password) throw new Error('All fields are required');

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error('Incorrect email');

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error('Incorrect password');

    const token = createToken(user.id);

    res.status(200).json({
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      _id: user.id,
      token,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const signupUser = async (req, res) => {
  try {
    let { firstName, lastName, email, password, phone, role } = req.body;

    if (!firstName || !lastName || !email || !password) {
      return res.status(400).json({ error: 'Required fields: firstName, lastName, email, password' });
    }

    if (!validator.isEmail(email)) throw new Error('Email is not valid');

    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) throw new Error('Email already in use');

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        password: hashedPassword,
        phone: phone || '',
        role: ['couple', 'vendor'].includes(role) ? role : 'couple',
      },
    });

    const token = createToken(user.id);

    res.status(201).json({
      message: 'User successfully registered!',
      user: {
        _id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const getUserByID = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) return res.status(400).json({ error: 'User ID is required' });
    if (req.user.id !== id) return res.status(403).json({ error: 'Not authorized' });

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    res.status(200).json({ user: toPublicUser(user) });
  } catch (error) {
    res.status(500).json({ error: 'Server error while fetching user' });
  }
};

const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;

    if (req.user && req.user.id !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this account' });
    }

    await prisma.user.delete({ where: { id: userId } });
    res.status(200).json({ message: 'Account deleted successfully' });
  } catch (error) {
    if (error.code === 'P2025') return res.status(404).json({ message: 'User not found' });
    res.status(500).json({ message: 'Server error while deleting account' });
  }
};

const changeEmail = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id) return res.status(403).json({ error: 'Not authorized' });

    const { newEmail, password } = req.body;

    if (!newEmail || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Incorrect password' });

    const emailExists = await prisma.user.findUnique({ where: { email: newEmail } });
    if (emailExists && emailExists.id !== id) {
      return res.status(400).json({ error: 'Email is already in use by another account' });
    }

    const updated = await prisma.user.update({ where: { id }, data: { email: newEmail } });

    res.status(200).json({
      message: 'Email updated successfully',
      user: toPublicUser(updated),
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error while updating email' });
  }
};

module.exports = { updateUser, loginUser, signupUser, getUserByID, deleteUser, changeEmail };
