import { Router } from "express";
import {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    updateTaskStatus,
    getTaskStats,
    getMyTasks,
    getAssignableUsers
} from "../controllers/task.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";

const router = Router();

// All task routes require authentication
router.use(verifyJWT);

// Task CRUD routes
router.route("/").post(createTask).get(getAllTasks);
router.route("/my-tasks").get(getMyTasks);
router.route("/stats").get(getTaskStats);
router.route("/assignable-users").get(getAssignableUsers); // New route
router.route("/:taskId").get(getTaskById).patch(updateTask).delete(deleteTask);
router.route("/:taskId/status").patch(updateTaskStatus);

export default router;