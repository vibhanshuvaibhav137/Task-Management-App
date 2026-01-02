import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { Task } from "../models/task.model.js";
import { User } from "../models/user.model.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { TASK_STATUS, PRIORITY_LEVELS } from "../constants.js";
import mongoose from "mongoose";

const createTask = asyncHandler(async (req, res) => {
    const { title, description, dueDate, priority, assignedTo } = req.body;

    if ([title, description, dueDate].some((field) => field?.trim() === "")) {
        throw new ApiError(400, "Title, description, and due date are required");
    }

    // Role-based assignment logic
    let finalAssignedTo = req.user._id; // Default to current user

    if (assignedTo) {
        // Only admin can assign tasks to other users
        if (req.user.role === "admin") {
            // Verify assigned user exists
            const assignedUser = await User.findById(assignedTo);
            if (!assignedUser) {
                throw new ApiError(404, "Assigned user not found");
            }
            finalAssignedTo = assignedTo;
        } else {
            // Regular users can only assign to themselves
            if (assignedTo.toString() !== req.user._id.toString()) {
                throw new ApiError(403, "You can only assign tasks to yourself. Only admins can assign tasks to other users.");
            }
            finalAssignedTo = req.user._id;
        }
    }

    const task = await Task.create({
        title,
        description,
        dueDate: new Date(dueDate),
        priority: priority || PRIORITY_LEVELS.MEDIUM,
        assignedTo: finalAssignedTo,
        createdBy: req.user._id,
    });

    const createdTask = await Task.findById(task._id)
        .populate("assignedTo", "fullName email username")
        .populate("createdBy", "fullName email username");

    return res
        .status(201)
        .json(new ApiResponse(201, createdTask, "Task created successfully"));
});

const getAllTasks = asyncHandler(async (req, res) => {
    const {
        page = 1,
        limit = 10,
        status,
        priority,
        assignedTo,
        search,
        sortBy = "createdAt",
        sortOrder = "desc"
    } = req.query;

    const query = {};

    // If user is not admin, only show tasks assigned to them or created by them
    if (req.user.role !== "admin") {
        query.$or = [
            { assignedTo: req.user._id },
            { createdBy: req.user._id }
        ];
    }

    // Apply filters
    if (status) query.status = status;
    if (priority) query.priority = priority;
    if (assignedTo) query.assignedTo = assignedTo;

    // Search functionality
    if (search) {
        const searchQuery = {
            $or: [
                { title: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ]
        };
        
        if (query.$or) {
            query.$and = [{ $or: query.$or }, searchQuery];
            delete query.$or;
        } else {
            Object.assign(query, searchQuery);
        }
    }

    const options = {
        page: parseInt(page),
        limit: parseInt(limit),
        sort: { [sortBy]: sortOrder === "desc" ? -1 : 1 },
        populate: [
            { path: "assignedTo", select: "fullName email username" },
            { path: "createdBy", select: "fullName email username" }
        ]
    };

    try {
        const tasks = await Task.paginate(query, options);
        return res
            .status(200)
            .json(new ApiResponse(200, tasks, "Tasks fetched successfully"));
    } catch (error) {
        console.error("Error fetching tasks:", error);
        throw new ApiError(500, "Failed to fetch tasks");
    }
});

const getMyTasks = asyncHandler(async (req, res) => {
    const {
        page = 1,
        limit = 10,
        status,
        priority,
        search,
        sortBy = "createdAt",
        sortOrder = "desc"
    } = req.query;

    const query = { assignedTo: req.user._id };

    // Apply filters
    if (status) query.status = status;
    if (priority) query.priority = priority;

    // Search functionality
    if (search) {
        query.$or = [
            { title: { $regex: search, $options: "i" } },
            { description: { $regex: search, $options: "i" } }
        ];
    }

    const options = {
        page: parseInt(page),
        limit: parseInt(limit),
        sort: { [sortBy]: sortOrder === "desc" ? -1 : 1 },
        populate: [
            { path: "assignedTo", select: "fullName email username" },
            { path: "createdBy", select: "fullName email username" }
        ]
    };

    try {
        const tasks = await Task.paginate(query, options);
        return res
            .status(200)
            .json(new ApiResponse(200, tasks, "My tasks fetched successfully"));
    } catch (error) {
        console.error("Error fetching my tasks:", error);
        throw new ApiError(500, "Failed to fetch my tasks");
    }
});

const getTaskById = asyncHandler(async (req, res) => {
    const { taskId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task ID");
    }

    const task = await Task.findById(taskId)
        .populate("assignedTo", "fullName email username")
        .populate("createdBy", "fullName email username");

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    // Check if user has permission to view this task
    if (req.user.role !== "admin" && 
        task.assignedTo._id.toString() !== req.user._id.toString() &&
        task.createdBy._id.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Access denied");
    }

    return res
        .status(200)
        .json(new ApiResponse(200, task, "Task fetched successfully"));
});

const updateTask = asyncHandler(async (req, res) => {
    const { taskId } = req.params;
    const { title, description, dueDate, priority, assignedTo, status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task ID");
    }

    const task = await Task.findById(taskId);

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    // Check if user has permission to update this task
    if (req.user.role !== "admin" && 
        task.createdBy.toString() !== req.user._id.toString() &&
        task.assignedTo.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Access denied");
    }

    const updateFields = {};
    if (title) updateFields.title = title;
    if (description) updateFields.description = description;
    if (dueDate) updateFields.dueDate = new Date(dueDate);
    if (priority) updateFields.priority = priority;
    if (status) updateFields.status = status;

    // Handle task assignment updates with role-based logic
    if (assignedTo && assignedTo !== task.assignedTo.toString()) {
        if (req.user.role === "admin") {
            // Admin can assign to anyone
            const assignedUser = await User.findById(assignedTo);
            if (!assignedUser) {
                throw new ApiError(404, "Assigned user not found");
            }
            updateFields.assignedTo = assignedTo;
        } else {
            // Regular users can only assign to themselves
            if (assignedTo.toString() !== req.user._id.toString()) {
                throw new ApiError(403, "You can only assign tasks to yourself. Only admins can assign tasks to other users.");
            }
            updateFields.assignedTo = req.user._id;
        }
    }

    const updatedTask = await Task.findByIdAndUpdate(
        taskId,
        updateFields,
        { new: true, runValidators: true }
    )
        .populate("assignedTo", "fullName email username")
        .populate("createdBy", "fullName email username");

    return res
        .status(200)
        .json(new ApiResponse(200, updatedTask, "Task updated successfully"));
});

const deleteTask = asyncHandler(async (req, res) => {
    const { taskId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task ID");
    }

    const task = await Task.findById(taskId);

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    // Check if user has permission to delete this task
    if (req.user.role !== "admin" && task.createdBy.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Access denied");
    }

    await Task.findByIdAndDelete(taskId);

    return res
        .status(200)
        .json(new ApiResponse(200, {}, "Task deleted successfully"));
});

const updateTaskStatus = asyncHandler(async (req, res) => {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(taskId)) {
        throw new ApiError(400, "Invalid task ID");
    }

    if (!Object.values(TASK_STATUS).includes(status)) {
        throw new ApiError(400, "Invalid status value");
    }

    const task = await Task.findById(taskId);

    if (!task) {
        throw new ApiError(404, "Task not found");
    }

    // Check if user has permission to update this task
    if (req.user.role !== "admin" && 
        task.assignedTo.toString() !== req.user._id.toString() &&
        task.createdBy.toString() !== req.user._id.toString()) {
        throw new ApiError(403, "Access denied");
    }

    const updatedTask = await Task.findByIdAndUpdate(
        taskId,
        { status },
        { new: true, runValidators: true }
    )
        .populate("assignedTo", "fullName email username")
        .populate("createdBy", "fullName email username");

    return res
        .status(200)
        .json(new ApiResponse(200, updatedTask, "Task status updated successfully"));
});

const getTaskStats = asyncHandler(async (req, res) => {
    try {
        const userId = req.user.role === "admin" ? null : req.user._id;
        
        const matchStage = userId ? {
            $or: [
                { assignedTo: new mongoose.Types.ObjectId(userId) },
                { createdBy: new mongoose.Types.ObjectId(userId) }
            ]
        } : {};

        const stats = await Task.aggregate([
            { $match: matchStage },
            {
                $group: {
                    _id: null,
                    total: { $sum: 1 },
                    pending: {
                        $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] }
                    },
                    inProgress: {
                        $sum: { $cond: [{ $eq: ["$status", "in-progress"] }, 1, 0] }
                    },
                    completed: {
                        $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] }
                    },
                    highPriority: {
                        $sum: { $cond: [{ $eq: ["$priority", "high"] }, 1, 0] }
                    },
                    mediumPriority: {
                        $sum: { $cond: [{ $eq: ["$priority", "medium"] }, 1, 0] }
                    },
                    lowPriority: {
                        $sum: { $cond: [{ $eq: ["$priority", "low"] }, 1, 0] }
                    },
                    overdue: {
                        $sum: {
                            $cond: [
                                {
                                    $and: [
                                        { $lt: ["$dueDate", new Date()] },
                                        { $ne: ["$status", "completed"] }
                                    ]
                                },
                                1,
                                0
                            ]
                        }
                    }
                }
            }
        ]);

        const result = stats[0] || {
            total: 0,
            pending: 0,
            inProgress: 0,
            completed: 0,
            highPriority: 0,
            mediumPriority: 0,
            lowPriority: 0,
            overdue: 0
        };

        return res
            .status(200)
            .json(new ApiResponse(200, result, "Task statistics fetched successfully"));
    } catch (error) {
        console.error("Error fetching task stats:", error);
        throw new ApiError(500, "Failed to fetch task statistics");
    }
});

// New endpoint to get users that current user can assign tasks to
const getAssignableUsers = asyncHandler(async (req, res) => {
    try {
        let users;
        
        if (req.user.role === "admin") {
            // Admin can see all users for assignment
            users = await User.find({}).select("fullName email username role");
        } else {
            // Regular users can only see themselves
            users = [req.user];
        }
        
        return res
            .status(200)
            .json(new ApiResponse(200, users, "Assignable users fetched successfully"));
    } catch (error) {
        console.error("Error fetching assignable users:", error);
        throw new ApiError(500, "Failed to fetch assignable users");
    }
});

export {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    updateTaskStatus,
    getTaskStats,
    getMyTasks,
    getAssignableUsers
};