const express = require("express");

const app = express();

const PORT = 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Welcome to JACIT Kubernetes CI/CD Project</h1>
        <h2>Application Version: v1</h2>
        <p>Deployed using Jenkins and Kubernetes</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
