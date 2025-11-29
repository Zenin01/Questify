require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { connectDB } = require('./config/db');
const routes = require('./routes');
const csrf = require('./middleware/csrf');

const app = express();
const PORT = process.env.PORT || 4001;

// Connect DB
connectDB().then(() => console.log('MongoDB connected')).catch((e) => console.error('DB connection error', e));

// Middleware
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(morgan('dev'));

// Optional CSRF protection (double-submit token), enabled when CSRF_ENABLED='true'
app.use(csrf);

// API
app.use('/api', routes);

app.get('/', (req, res) => res.json({ ok: true, message: 'Questify backend running' }));

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
