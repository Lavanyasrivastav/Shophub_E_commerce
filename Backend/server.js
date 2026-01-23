//importing step
const express = require('express');
const mongoose = require('mongoose');//used for connecting node->MongoDB
const cors = require('cors');//Allows cross origin request
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.get('/__test', (req, res) => {
  res.json({ ok: true });
});

app.get('/health', (req, res) => {
  res.send('Backend is alive');
});


// Middleware
app.use(cors({
  origin: '*', // later restrict to frontend URL
  credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));
  // const connectDB = require(./config/db)
  //connectDB()

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/users', require('./routes/users'));

app.get('/', (req, res) => {
  res.send('E-commerce API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));