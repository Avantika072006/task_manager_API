
const express = require("express");

const router = express.Router();

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controllers/taskController");

// CREATE
router.post("/add", createTask);

// READ
router.get("/all", getTasks);

// UPDATE
router.put("/update/:id", updateTask);

// DELETE
router.delete("/delete/:id", deleteTask);

module.exports = router;
