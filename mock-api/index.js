const express = require("express");
const app = express();

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/mock/data", async (req, res) => {
  if (req.query.fail === "true") {
    return res.status(500).json({ message: "Simulated upstream failure" });
  }

  if (req.query.delay) {
    await new Promise(r => setTimeout(r, Number(req.query.delay)));
  }

  res.json({
    message: "Data from upstream",
    timestamp: Date.now()
  });
});

app.listen(8081, () => {
  console.log("Mock API running on port 8081");
});
