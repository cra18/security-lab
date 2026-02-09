const express = require("express");
const app = express();
const PORT = 3000;

// translate JSON requests into JavaScript
app.use(express.json());

// root page
app.get("/", (req, res) => {
  res.send("Security Lab is running");
});

// listen on port and add console log
// node server.js to run
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
