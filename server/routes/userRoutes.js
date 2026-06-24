import express from "express";
import { getUserById, getUserResumes, loginUser, registerUser } from "../controllers/userController.js";
import protect from "../middlewares/authMiddlewares.js";
import { forgotPassword, resetPassword } from "../controllers/userController.js";


const userRouter = express.Router();

userRouter.post('/register', registerUser);
userRouter.post('/login', loginUser);
userRouter.get('/data',protect, getUserById);
userRouter.get('/resumes',protect, getUserResumes);
userRouter.post('/forgot-password', forgotPassword);
userRouter.post('/reset-password/:token', resetPassword);


export default userRouter;

