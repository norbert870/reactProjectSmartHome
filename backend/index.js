const express = require("express");
const { Pool } = require("pg");
const bodyParser = require("body-parser");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt"); 

const app = express();
const port = 5000;

const JWT_SECRET = process.env.JWT_SECRET || "your_secret_key";

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

app.use(bodyParser.json());
app.use(cors());

app.post("/register", async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "All fields must be filled out correctly" });
  }

  try {
    const existingUser = await pool.query("SELECT * FROM users WHERE username = $1", [username]);
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: "User exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username",
      [username, hashedPassword] 
    );

    res.status(201).json({ message: "Registration successful!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error. Please try again" });
  }
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;

  pool.query("SELECT * FROM users WHERE username = $1", [username], async (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Database error" });
    }

    const user = result.rows[0];
    if (!user) {
      return res.status(400).json({ message: "Incorrect username or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect username or password" });
    }

    const token = jwt.sign(
      { userId: user.id, username: user.username, is_admin: user.is_admin },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Logged in successfully", token, userId: user.id });
  });
});

app.get("/api/logs/:userId", async (req, res) => {
  const userId = parseInt(req.params.userId, 10);

  try {
    const result = await pool.query(
      `SELECT temperature, cameras_on, alarm_on, kitchen_light_on, bathroom_light_on, livingroom_light_on 
       FROM logs 
       WHERE user_id = $1
       ORDER BY created_at DESC LIMIT 1`,
      [userId]
    );

    if (result.rows.length > 0) {
      res.json(result.rows[0]);
    } else {
      res.status(404).send("No logs found for this user");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Error while fetching data");
  }
});

app.post('/log', (req, res) => {
  const { userId, temperature, cameras_on, alarm_on, kitchen_light_on, bathroom_light_on, livingroom_light_on } = req.body;

  if (typeof userId !== 'number' || !temperature || typeof cameras_on !== 'boolean' || typeof alarm_on !== 'boolean' || typeof kitchen_light_on !== 'boolean' || typeof bathroom_light_on !== 'boolean' || typeof livingroom_light_on !== 'boolean') {
    return res.status(400).json({ message: 'All fields must be filled out correctly' });
  }

  const query = `
    INSERT INTO logs (user_id, temperature, cameras_on, alarm_on, kitchen_light_on, bathroom_light_on, livingroom_light_on)
    VALUES ($1, $2, $3, $4, $5, $6, $7)
    RETURNING *;
  `;
  
  pool.query(query, [userId, temperature, cameras_on, alarm_on, kitchen_light_on, bathroom_light_on, livingroom_light_on], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Error log' });
    }

    res.status(201).json({
      message: 'Log saved',
      log: result.rows[0],
    });
  });
});




app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
