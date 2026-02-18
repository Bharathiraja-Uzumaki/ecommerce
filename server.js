const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// RDS Connection - Replace with your RDS details
const db = mysql.createConnection({
  host: 'ecommerce-db.cg1ks4a8m0q1.us-east-1.rds.amazonaws.com', // From AWS Console
  user: 'admin', // Your RDS username
  password: 'Bharathi',
  database: 'ecommerce'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Connected to RDS MySQL');
});

// Routes
app.get('/', (req, res) => {
  db.query('SELECT * FROM products', (err, products) => {
    if (err) return res.send('Error');
    res.render('index', { products });
  });
});

app.get('/products', (req, res) => {
  db.query('SELECT * FROM products', (err, results) => {
    if (err) return res.status(500).json({ error: 'Error' });
    res.json(results);
  });
});

app.post('/products', (req, res) => {
  const { name, description, price, stock, category_id } = req.body;
  const sql = 'INSERT INTO products (name, description, price, stock, category_id) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [name, description, price, stock, category_id], (err) => {
    if (err) return res.status(500).send('Error');
    res.status(201).send('Product created');
  });
});

// Add more CRUD as needed from tutorial

app.listen(port, () => console.log(`Server on port ${port}`));
