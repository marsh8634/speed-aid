// Import express
const express = require('express');
const app = express();

// Import dotenv for environment variables
require('dotenv').config();

// Example route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// Example variable
let myVar = 10;
console.log(myVar); // ✅ No "not defined" error
