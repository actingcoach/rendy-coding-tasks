// app.js

const express = require('express');
const app = express();
const PORT = 3000;

// Mock database (in a real app, this would be a database query)
const items = [
    { id: '1', name: 'Drill Set', category: 'tools', rent_count: 120 },
    { id: '2', name: 'Party Tent', category: 'events', rent_count: 25 },
    { id: '3', name: 'Laptop', category: 'electronics', rent_count: 85 },
    { id: '4', name: 'Winter Coat', category: 'clothing', rent_count: 50 },
    { id: '5', name: 'Camera Lens', category: 'electronics', rent_count: 150 },
    { id: '6', name: 'Lawn Mower', category: 'tools', rent_count: 90 },
    { id: '7', name: 'Projector', category: 'electronics', rent_count: 45 },
    { id: '8', name: 'Mountain Bike', category: 'sports', rent_count: 105 },
    { id: '9', name: 'Dress', category: 'clothing', rent_count: 35 },
    { id: '10', name: 'Power Washer', category: 'tools', rent_count: 130 }
];

// Middleware to allow cross-origin requests
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');
    next();
});

// Candidate's task:
// Create an API endpoint /api/top-items that returns the top 5 most rented items.
// The endpoint should be able to accept an optional 'category' query parameter
// to filter the results before sorting.

// Add your code here...

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
