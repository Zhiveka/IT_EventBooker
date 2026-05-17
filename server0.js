const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from FrontEnd folder
app.use(express.static(path.join(__dirname, 'FrontEnd')));

// For SPA (Single Page Application), serve index.html for all routes
app.get('*', (req, res) => {
  console.log(path.join(__dirname, 'FrontEnd', 'index.html'));
  res.sendFile(path.join(__dirname, 'FrontEnd', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});