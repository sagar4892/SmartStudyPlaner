import express from 'express';
import upload from "../middleware/upload.js";
const router = express.Router();

// to load a controller in userRouter...
import * as userController from '../controller/userController.js';

router.post("/save", userController.save);
router.post("/login", userController.login);
router.get("/fetch", userController.fetch);
router.patch("/update", userController.update);
router.delete("/delete", userController.deleteuser);
router.get("/verify/:token", userController.verifyEmail);
router.post("/forgot-password", userController.forgotPassword);
router.post("/reset-password/:token", userController.resetPassword);
router.patch("/change-password", userController.changePassword);
router.post("/upload-profile", upload.single("photo"), userController.uploadProfile);

export default router;