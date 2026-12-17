import { AuthenticationController } from "../controller/auth.controller";
import { asyncHandler } from "../middlewares/asyncHandler";
import { authenticate } from "../middlewares/auth";
import { AuthenticationService } from "../services/Authentication.service";
import { UserService } from "../services/UserService";
import express from 'express';

const authService=new AuthenticationService();
const userService=new UserService();
const authController=new AuthenticationController(authService,userService);
const router=express.Router();
router.route('/login').post(asyncHandler(authController.login.bind(authController)));
router.route('/logout').get(authenticate, authController.logout.bind(authController));
export default router;