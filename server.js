
const express = require("express");
const mongoose = require("mongoose");

const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/taskmanager")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((error) => {
    console.log("MongoDB Error:", error);
});

// Import routes
const taskRoutes = require("./routes/taskRoutes");

// Use routes
app.use("/api/tasks", taskRoutes);

// Default route
app.get("/", (req, res) => {
    res.send("Task Manager API is Running");
});

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
