// server.js - Complete Secure Backend Entry Point
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares Setup
app.use(cors());
app.use(express.json()); // Built-in body parser for processing incoming JSON

// Standard Server Health Route
app.get('/api/status', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend pipeline is active and running successfully.",
        timestamp: new Date()
    });
});

// Global Error Handling Middleware to catch operational defects
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: "An internal unexpected server error occurred."
    });
});

// Server Initialization Logic
const PORT = process.env.PORT || 5000;

const startServer = () => {
    try {
        app.listen(PORT, () => {
            console.log(`\n=================================================`);
            console.log(`🚀 SECURE BACKEND RUNNING ON: http://localhost:${PORT}`);
            console.log(`ℹ️ Status Check: Try opening http://localhost:${PORT}/api/status`);
            console.log(`=================================================\n`);
        });
    } catch (error) {
        console.error("❌ Server startup critical failure:", error.message);
        process.exit(1);
    }
};

startServer();