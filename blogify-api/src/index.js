const express = require("express");
const cors = require("cors");

const mainRouter = require("./routes");
const errorHandler = require("./middleware/error.middleware");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Main API router
app.use("/api/v1", mainRouter);

// Error handler
app.use(errorHandler);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});