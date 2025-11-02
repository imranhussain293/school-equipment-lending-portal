// Student assignment - manual/simple implementation
// Kept intentionally simple for the assignment submission.
// - lowdb (file-based JSON) used for persistence
// - passwords stored as plain text (by assignment requirement)
// - no external DB or heavy native modules
// server.js
const express = require('express');
const cors = require('cors');
// persistence switched to lowdb (file-based JSON). mongoose/sqlite removed.
const app = express();
const logger = require('./logger');
const port = 3001;
const { findUser, addUser } = require('./simple-lowdb');

// No external DB required. simple-lowdb persists to server/data/db.json.

app.use(cors());
app.use(express.json());


app.post('/api/signup', (req, res) => {
    const { username, password, role } = req.body;
    logger.info(`Signup request: ${JSON.stringify(req.body)}`);

    // Use lowdb file persistence
    try {
        const existingUser = findUser(username);
        if (existingUser) {
            return res.status(409).json({ message: 'Username already exists!' });
        }
        addUser({ username, password, role });
        res.json({ message: 'success' });
    } catch (err) {
        logger.error('Signup error (lowdb):', err);
        res.status(500).json({ message: 'Error during signup' });
    }
});

// Login route
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    logger.info(`Login request: ${JSON.stringify(req.body)}`);
    try {
        const user = findUser(username);
        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Invalid credentials!' });
        }
        const token = 'dummy-token';
        res.json({ token, role: user.role });
    } catch (err) {
        logger.error('Login error (lowdb):', err);
        res.status(500).json({ message: 'Error during login' });
    }
});

app.listen(port, () => {
    console.log(`Backend server listening at http://localhost:${port}`);
});
