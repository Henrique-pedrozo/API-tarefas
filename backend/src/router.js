const express = require("express");
const tasksController = require("./controllers/tasksController");
const tasksMiddlewares = require("./middlewares/tasksMiddleware")

const router = express.Router();

router.get("/tasks", tasksController.getAll);
router.get("/tasks/:id", tasksController.getById);
router.post("/tasks", tasksMiddlewares.validateFieldTitle, tasksController.createTask);
router.delete("/tasks/:id", tasksController.deleteTask);
router.put("/tasks/:id", tasksMiddlewares.validateFieldStatus, tasksMiddlewares.validateFieldTitle, tasksController.updateTask);

module.exports = router;
