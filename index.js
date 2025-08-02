const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

let users = [];

// Signup route
app.post('/signup', (req, res) => {
  const { username, password } = req.body;
  const userExists = users.find(user => user.username === username);
  
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  users.push({ username, password });
  res.status(201).json({ message: 'User created successfully' });
});

// Login route
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    res.status(200).json({ message: 'Login successful' });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Default route
app.get('/', (req, res) => {
  res.send('API Server is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
// logs
app.get('/', (req, res) => {
  res.send('API Server is running...');
});

app.listen(PORT, () => {
  console.log(Stack,level,package,message);
});