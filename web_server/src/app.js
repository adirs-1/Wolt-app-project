const express = require('express');
const app = express();
const port = 3000;

// Parse incoming JSON requests
app.use(express.json());

app.get('/api', (req, res) => {
    res.json({ message: "Wolt Node.js MVC backend is running!" });
});

app.listen(port, () => {
    console.log(`Web server listening on port ${port}`);
});