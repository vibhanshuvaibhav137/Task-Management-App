import { Router } from "express";
import { 
    registerUser,
    loginUser,
    logoutUser, 
    refreshAccessToken, 
    getCurrentUser,
    getAllUsers,
    updateAccountDetails,
    changeCurrentPassword
} from "../controllers/user.controller.js";
import { verifyJWT, isAdmin } from "../middleware/auth.middleware.js";

const router = Router()

// Public routes
router.route("/register").post(registerUser)
router.route("/login").post(loginUser)
router.route("/refresh-token").post(refreshAccessToken)

// Protected routes
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/current-user").get(verifyJWT, getCurrentUser)
router.route("/update-account").patch(verifyJWT, updateAccountDetails)
router.route("/change-password").post(verifyJWT, changeCurrentPassword)

// Admin routes
router.route("/all-users").get(verifyJWT, getAllUsers)

export default router