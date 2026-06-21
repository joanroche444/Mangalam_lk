const prisma = require('../prisma/client');

const createProject = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ error: 'Unauthorized' });

    const { name, date, venue, city, guests, rooms, theme, groomName, brideName, groomsmen, bridesmaids, otherCrew, image } = req.body;

    const project = await prisma.project.create({
      data: {
        userId: req.user.id,
        name,
        date: date ? new Date(date) : null,
        venue,
        city,
        guests: guests ? parseInt(guests) : null,
        rooms: rooms ? parseInt(rooms) : null,
        theme,
        groomName,
        brideName,
        groomsmen: groomsmen || [],
        bridesmaids: bridesmaids || [],
        otherCrew: otherCrew || [],
        image,
      },
    });

    res.status(201).json({ ...project, _id: project.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, guests, rooms, ...rest } = req.body;

    const project = await prisma.project.findUnique({ where: { id } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized to update this project' });

    const updated = await prisma.project.update({
      where: { id },
      data: {
        ...rest,
        date: date ? new Date(date) : undefined,
        guests: guests ? parseInt(guests) : undefined,
        rooms: rooms ? parseInt(rooms) : undefined,
      },
    });

    res.json({ ...updated, _id: updated.id });
  } catch (err) {
    if (err.code === 'P2025') return res.status(404).json({ error: 'Project not found' });
    res.status(500).json({ error: err.message });
  }
};

const deleteProject = async (req, res) => {
  try {
    const project = await prisma.project.findUnique({ where: { id: req.params.id } });
    if (!project) return res.status(404).json({ error: 'Project not found' });
    if (project.userId !== req.user.id) return res.status(403).json({ error: 'Not authorized to delete this project' });

    await prisma.project.delete({ where: { id: req.params.id } });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    if (err.code === 'P2025') return res.status(404).json({ error: 'Project not found' });
    res.status(500).json({ error: err.message });
  }
};

const getUserProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: req.user.id },
      orderBy: { date: 'desc' },
    });
    res.status(200).json(projects.map((p) => ({ ...p, _id: p.id })));
  } catch (err) {
    res.status(500).json({ error: 'Server error while fetching user projects' });
  }
};

module.exports = { createProject, updateProject, deleteProject, getUserProjects };
