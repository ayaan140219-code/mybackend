const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 10000;

// Yahan humne Netlify aur local dono URLs ko data bhejne ki permission de di hai
app.use(cors({
    origin: '*', 
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());

// Test route taaki pata chale server working hai
app.get('/api/status', (req, res) => {
    console.log("=== GET Request Received on /api/status ===");
    res.json({ message: "Backend is running smoothly!" });
});

// Asli POST route jahan Netlify se data aayega
app.post('/api/status', (req, res) => {
    console.log("=========================================");
    console.log("🚀 NEW DATA RECEIVED FROM FRONTEND:");
    console.log("Time:", new Date().toLocaleString());
    console.log("Body Content:", req.body);
    console.log("=========================================");
    
    // Bina crash huye success response bhejna
    res.status(200).json({ 
        status: "success", 
        message: "Data successfully processed" 
    });
});

app.listen(PORT, () => {
    console.log(`Server is running live on port ${PORT}`);
});
