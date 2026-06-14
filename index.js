const express = require('express');

const cors = require("cors")

const app = express();
const PORT = 4000;

require('./conn');
app.use(express.json());

app.use(cors({
    credentials: true,
    origin: 'http://localhost:5173'
}))

const UserRoutes = require('./routes/user')
const resumeRoutes = require('./routes/resume')


app.use('/api/user',UserRoutes);
app.use('/api/resume', resumeRoutes);
app.listen(PORT, () => {
    console.log('running')
})