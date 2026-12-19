import express from 'express';
import { UserRepository } from '../repository/sqlite/UserRepository';
import { UserService } from '../services/UserService';
import { UserController } from '../controller/User.controller';
import { authenticate } from '../middlewares/auth';
import { asyncHandler } from '../middlewares/asyncHandler';




const UserRoutes=express.Router();
const userService=new UserService();
const userController=new UserController(userService);
UserRoutes.route('/').get(authenticate,asyncHandler(userController.getAllUsers.bind(userController)))
.post(asyncHandler(userController.createUser.bind(userController)));
UserRoutes.route('/:id').get(authenticate,asyncHandler(userController.getUserById.bind(userController)))
.put(authenticate,asyncHandler(userController.updateUser.bind(userController)))
.delete(authenticate,asyncHandler(userController.deleteUser.bind(userController)));

export default UserRoutes;