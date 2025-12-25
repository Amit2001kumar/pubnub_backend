const db = require('../config/db');

exports.contactSales = (req, res) => {
  const { first_name, last_name, email, company_name, use_case, country, message } = req.body;
  db.query(
    'INSERT INTO contact_sales (first_name,last_name,email,company_name,use_case,country,message) VALUES (?,?,?,?,?,?,?)',
    [first_name, last_name, email, company_name, use_case, country, message],
    () => res.json({ message: 'Contact Sales Submitted' })
  );
};

exports.contactUs = (req, res) => {
  const { name, email, message } = req.body;
  db.query(
    'INSERT INTO contact_us (name,email,message) VALUES (?,?,?)',
    [name, email, message],
    () => res.json({ message: 'Contact Us Submitted' })
  );
};