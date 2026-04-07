const express = require('express');
const cors = require('cors');
require('dotenv').config();

const studentsRoutes = require('./routes/studentsRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/student', studentsRoutes);

const port = process.env.port|| 5001;

app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
