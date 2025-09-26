const express = require('express');
const bcrypt = require('bcrypt');
const app = express();
const PORT = 5000;

const users = [];

app.use(express.json());

// Register user
app.post('/users', async (req, res) => {
    try {
        const { username, password } = req.body;
        const passwordHash = await bcrypt.hash(password, 10);
        const user = { username, passwordHash };
        users.push(user);
        res.status(200).send('User registered successfully');
    } catch (err) {
        res.status(500).send('Error creating user');
    }
});

// Login user
app.post('/users/login', async (req, res) => {
    const { username, password } = req.body;

    // find user
    const user = users.find(u => u.username === username);
    if (!user) {
        return res.status(404).send('User not found');
    }

    try {
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (isMatch) {
            res.status(200).send('Login successful');
        } else {
            res.status(401).send('Access denied');
        }
    } catch (err) {
        res.status(500).send('Server error');
    }
});

app.listen(PORT, () => {
    console.log(`Server is listening on ${PORT}`);
});