const prisma = require('../prisma/client');
const xlsx = require('xlsx');

exports.addIncome = async (req, res) => {
  try {
    const { icon, source, amount, date } = req.body;

    if (!source || !amount || !date) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a positive number' });
    }

    const newIncome = await prisma.income.create({
      data: {
        userId: req.user.id,
        icon,
        source,
        amount: parsedAmount,
        date: new Date(date),
      },
    });

    res.status(200).json({ ...newIncome, _id: newIncome.id });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.getAllIncome = async (req, res) => {
  try {
    const income = await prisma.income.findMany({
      where: { userId: req.user.id },
      orderBy: { date: 'desc' },
    });
    res.json(income.map((i) => ({ ...i, _id: i.id })));
  } catch (error) {
    res.status(500).json({ message: 'Server Error', details: error.message });
  }
};

exports.deleteIncome = async (req, res) => {
  try {
    const income = await prisma.income.findUnique({ where: { id: req.params.id } });
    if (!income) return res.status(404).json({ message: 'Income not found' });
    if (income.userId !== req.user.id) return res.status(403).json({ message: 'Not authorized' });

    await prisma.income.delete({ where: { id: req.params.id } });
    res.json({ message: 'Income deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.downloadIncomeExcel = async (req, res) => {
  try {
    const income = await prisma.income.findMany({
      where: { userId: req.user.id },
      orderBy: { date: 'desc' },
    });

    const data = income.map((item) => ({
      Source: item.source,
      Amount: item.amount,
      Date: item.date.toISOString().split('T')[0],
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, 'Income');

    const buffer = xlsx.write(wb, { type: 'buffer', bookType: 'xlsx' });

    res.setHeader('Content-Disposition', 'attachment; filename="income_details.xlsx"');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};
