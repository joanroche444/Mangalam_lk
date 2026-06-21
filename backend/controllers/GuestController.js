const prisma = require('../prisma/client');

const createGuest = async (req, res) => {
  try {
    const { projectId, name, category, contact, email } = req.body;

    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });

    const guest = await prisma.guest.create({
      data: { projectId, name, category: category || 'Other', contact, email },
    });
    res.status(201).json({ ...guest, _id: guest.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getGuests = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await prisma.project.findUnique({ where: { id: projectId } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });
    const guests = await prisma.guest.findMany({ where: { projectId } });
    res.json(guests.map((g) => ({ ...g, _id: g.id })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteGuest = async (req, res) => {
  try {
    const guest = await prisma.guest.findUnique({ where: { id: req.params.id } });
    if (!guest) return res.status(404).json({ error: 'Guest not found' });

    const project = await prisma.project.findUnique({ where: { id: guest.projectId } });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized' });

    await prisma.guest.delete({ where: { id: req.params.id } });
    res.json({ message: 'Guest deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createGuest, getGuests, deleteGuest };
