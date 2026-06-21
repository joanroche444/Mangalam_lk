const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const corsOptions = require('./config/corsOptions');

const userRoutes = require('./Routes/userRoutes');
const adminRoutes = require('./Routes/adminRoutes');
const projectRoutes = require('./Routes/ProjectRoutes');
const scheduleRoutes = require('./Routes/ScheduleRoutes');
const seatingRoutes = require('./Routes/SeatingRoutes');
const GuestRoutes = require('./Routes/GuestRoutes');
const VendorsRouting = require('./Routes/VendorsRouting');
const IncomeRoutes = require('./Routes/incomeRoutes');
const ExpenseRoutes = require('./Routes/expenseRoutes');
const DashboardRoutes = require('./Routes/dashboardRoutes');

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors(corsOptions));
app.use(express.json());

app.use('/api/user', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/vendor', VendorsRouting);
app.use('/api/projects', projectRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/seating', seatingRoutes);
app.use('/api/guests', GuestRoutes);
app.use('/api/income', IncomeRoutes);
app.use('/api/expense', ExpenseRoutes);
app.use('/api/dashboard', DashboardRoutes);

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
