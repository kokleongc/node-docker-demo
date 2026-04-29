const express = require("express");

const app = express();

const port = 80;

app.get("/", (req, res) => {
    return res.json({ hello: "world" });
});

module.exports = app.listen(port, () => {
    console.log(`Server started at *:${port}`);
});
