import { Router } from "express";
import { OrderController } from "../controller/order.controller";
import { OrderManagementService } from "../services/orderManagment.service";
import { asyncHandler } from "../middlewares/asyncHandler";
import { OrderMapper } from "../mappers/Order.mapper";
import { hasPermission } from "../middlewares/authorize";
import { Permission } from "../config/roles";

const orderController= new OrderController(new OrderManagementService());
const OrderRoutes=Router();
OrderRoutes.route('/').get(asyncHandler(orderController.getOrder.bind(orderController)))
.post(asyncHandler(orderController.createOrder.bind(orderController)));

OrderRoutes.route('/:id').get(hasPermission(Permission.READ_ORDER) ,asyncHandler(orderController.updateOrder.bind(orderController)))
.put(hasPermission(Permission.UPDATE_ORDER),asyncHandler(orderController.updateOrder.bind(orderController)))
.delete(hasPermission(Permission.DELETE_ORDER),asyncHandler(orderController.deleteOrder.bind(orderController)));

OrderRoutes.route('/analytics').get(asyncHandler(orderController.getOrder));


export default OrderRoutes;