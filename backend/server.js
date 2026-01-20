const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure logs directory exists
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir);
}

// Logging Middleware
app.use((req, res, next) => {
    const logMessage = `${new Date().toISOString()} - ${req.method} ${req.originalUrl}\n`;
    fs.appendFile(path.join(logsDir, 'access.log'), logMessage, (err) => {
        if (err) {
            console.error('Failed to write log:', err);
        }
    });
    next();
});

app.use(cors());
app.use(express.json());

// Routes
app.get('/api/demo', (req, res) => {
    let gitInfo = 'Not available';
    let dockerInfo = 'Not available';

    try {
        gitInfo = execSync('git rev-parse --short HEAD', { encoding: 'utf-8' }).trim();
    } catch (error) {
        gitInfo = 'Error retrieving git info';
    }

    try {
        dockerInfo = execSync('docker --version', { encoding: 'utf-8' }).trim();
    } catch (error) {
        dockerInfo = 'Error retrieving docker info';
    }

    res.json({
        message: 'Backend is running!',
        data: {
            git: gitInfo,
            docker: dockerInfo
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        error: 'Internal Server Error',
        message: err.message
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
