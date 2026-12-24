const express = require('express')
const cookieParser = require('cookie-parser');
const authRoutes = require('./src/routes/auth.routes');
const musicRoutes = require('./src/routes/music.routes');
const connectDB = require('./src/db/db');
const cors = require('cors');


const app = express();
require('dotenv').config();

// Middlewares



app.use(express.json());
app.use(cookieParser());



app.get('/', (req,res)=>{
    res.send('Server is Live!')
})

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
// Routes
app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);

// Database Connection

connectDB();

// Server Setup

const PORT = process.env.PORT;

app.listen(PORT, ()=>{
    console.log(`Server Running on ${PORT}`)
})

