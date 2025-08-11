import express from 'express';
import jwt from 'jsonwebtoken';
import cors from 'cors';
import bodyParser from 'body-parser';
import { Pool } from 'pg';

const app = express();
app.use(cors());
app.use(bodyParser.json());

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const auth = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.sendStatus(403);
  try {
    const decoded = jwt.verify(token.split(' ')[1], process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (e) {
    res.sendStatus(403);
  }
};

app.post('/bookings', auth, async (req, res) => {
  const { guest_name, pickup_location, drop_location, ...data } = req.body;
  const result = await pool.query(
    'INSERT INTO bookings (...) VALUES (...) RETURNING *',
    [...]
  );
  res.json(result.rows[0]);
});

app.get('/bookings', auth, async (req, res) => {
  const result = await pool.query('SELECT * FROM bookings WHERE company_id=$1', [req.user.company_id]);
  res.json(result.rows);
});

app.listen(3001);