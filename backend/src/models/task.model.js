import mongoose, {Schema} from "mongoose";
import mongoosePaginate from 'mongoose-paginate-v2';
import { PRIORITY_LEVELS, TASK_STATUS } from "../constants.js";

const taskSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        dueDate: {
            type: Date,
            required: true
        },
        priority: {
            type: String,
            enum: Object.values(PRIORITY_LEVELS),
            default: PRIORITY_LEVELS.MEDIUM
        },
        status: {
            type: String,
            enum: Object.values(TASK_STATUS),
            default: TASK_STATUS.PENDING
        },
        assignedTo: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        completedAt: {
            type: Date
        }
    },
    {
        timestamps: true
    }
)

// Add pagination plugin
taskSchema.plugin(mongoosePaginate);

// Index for better query performance
taskSchema.index({ assignedTo: 1, status: 1, priority: 1 })
taskSchema.index({ dueDate: 1 })

// Pre-save middleware to set completedAt when status changes to completed
taskSchema.pre("save", function(next) {
    if (this.isModified("status") && this.status === TASK_STATUS.COMPLETED) {
        this.completedAt = new Date();
    } else if (this.isModified("status") && this.status !== TASK_STATUS.COMPLETED) {
        this.completedAt = undefined;
    }
    next();
});

export const Task = mongoose.model("Task", taskSchema)