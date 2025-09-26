require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./db'); // connect to MongoDB

const adminRoutes = require('./routes/adminRoutes');
const projectRoutes = require('./routes/projectRoutes');  
const serviceRoutes = require('./routes/serviceRoutes');
const contactRoutes = require('./routes/contactRoutes');
const Dashboardroutes = require('./routes/Dashboardroutes');
const app = express();
const FRONTEND = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: FRONTEND }));
app.use(bodyParser.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/admin', adminRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/contact', contactRoutes); 
app.use('/api', Dashboardroutes); 

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
