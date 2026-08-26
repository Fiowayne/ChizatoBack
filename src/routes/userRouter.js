import { Router } from "express";
import {
  register,
  login,
  getAllUsers,
  updateUser,
  getUserById,
  deleteUser,
  forgotPassword,
} from "../controllers/userController.js";
import { verifyToken, isAdmin, isAdminOrSelf } from "../middleware/auth.js";

const userRouter = Router();

userRouter.post("/register", register);
userRouter.post("/login", login);
userRouter.post("/forgot-password", forgotPassword);
userRouter.get("/", verifyToken, isAdmin, getAllUsers);
userRouter.get("/:id", verifyToken, isAdminOrSelf, getUserById);
userRouter.put("/:id", verifyToken, isAdminOrSelf, updateUser);
userRouter.delete("/:id", verifyToken, isAdmin, deleteUser);
export default userRouter;
