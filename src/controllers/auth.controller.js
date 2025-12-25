const jwt = require("jsonwebtoken");
const db = require('../config/db');
const bcrypt = require('bcryptjs');

exports.signup = (req, res) => {
  const { first_name, last_name, email, password } = req.body;

  // ✅ Validation
  if (!email || !password) {
    return res.status(400).json({
      message: 'Email and password are required'
    });
  }

  // 1️⃣ Check email
  db.query(
    'SELECT id FROM users WHERE email = ?',
    [email],
    (err, result) => {

      // ✅ FIRST handle error
      if (err) {
        console.error('DB SELECT ERROR:', err);
        return res.status(500).json({
          message: 'Database error'
        });
      }

      // ✅ Safe check
      if (result && result.length > 0) {
        return res.status(409).json({
          message: 'Email already registered. Please login.'
        });
      }

      // 2️⃣ Insert user
      const hash = bcrypt.hashSync(password, 10);

      db.query(
        'INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)',
        [first_name, last_name, email, hash],
        (err2) => {

          if (err2) {
            console.error('DB INSERT ERROR:', err2);
            return res.status(500).json({
              message: 'Failed to register user'
            });
          }

          return res.json({
            message: 'Signup successful'
          });
        }
      );
    }
  );
};

exports.login = (req, res) => {
  const { email, password } = req.body;
  db.query("SELECT * FROM users WHERE email=?", [email], (err, result) => {
    if (!result || result.length === 0)
      return res.status(401).json({ message: "Invalid credentials" });

    const user = result[0];
    if (!bcrypt.compareSync(password, user.password))
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.json({ token });
  });
};
