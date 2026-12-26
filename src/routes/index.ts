
import { Router } from "express";
import { OrderController } from "../controller/order.controller";
import { OrderManagementService } from "../services/orderManagment.service";

import { authenticate } from "../middlewares/auth";
import router from "./auth.routes";
import UserRoutes from "./user.route";
import { hasRole } from "../middlewares/authorize";
import { ROLE } from "../config/roles";


const routes=Router();
routes.use('/orders',authenticate,router);
routes.use('/users',UserRoutes);
routes.use('/auth',router);
//routes.use('/admin',authenticate,hasRole([ROLE.admin]),AdminRoutes);






export default routes;
