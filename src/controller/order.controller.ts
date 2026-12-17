import { Request, Response, NextFunction } from "express";
import { OrderManagementService } from "../services/orderManagment.service";
import { ApiException } from "../util/exceptions/http/HttpException";
import { IIdentifiableOrderItem } from "../model/IOrder";

import { JsonRequestFactory } from "../mappers";
import logger from "../util/logger";
import { BadRequestException } from "../util/exceptions/http/BadRequestException";

export class OrderController{
    constructor(private readonly orderService:OrderManagementService){

    }
    public async createOrder(req:Request,res:Response){
        
            const orders:IIdentifiableOrderItem=JsonRequestFactory.create(req.body.category).map(req.body);
            if(!orders){
                throw new BadRequestException("Order is required to create a order");
            } 
            const newOrder=await this.orderService.createOrder(orders);
            res.status(201).json(newOrder);

      
    }
    public async updateOrder(req: Request, res: Response) {
        
            const id = req.params.id;
            if (!id) {
                throw new Error("Id is required to update an order");
            }

            
            const order: IIdentifiableOrderItem = JsonRequestFactory.create(req.body.category).map(req.body);
            if(!order){
                throw new Error("Order is required to update an order");
            }
            if(order.getId()!==id){
                throw new BadRequestException("Id in body and url should be same",{
                idNotSame:true,
                idInBody:order.getId(),
                idInParam:id
                });

            }
           const updatedorder= await this.orderService.updateOrder(order);
            res.status(200).json(order);
      
    }
    //create an order
    public async getOrder(req:Request,res:Response){
        
        const id=req.params.id;
        if(!id){
            throw new BadRequestException("Id is required");
        }
        if (typeof id !== "string" || !id) {
  throw new Error("Invalid order ID");
}
        const orders=await this.orderService.getOrder(id);
        res.status(200).json(orders);
        
        
       
    }
    public async getOrders(req: Request, res: Response) {
    
        console.log("STEP 1: Controller reached");

        const orders = await this.orderService.getAllOrders();

        console.log("STEP 2: Service finished");

        res.status(200).json(orders);

        console.log("STEP 3: Response sent");
    
}
public async deleteOrder(req: Request, res: Response): Promise<void> {
    const { id } = req.params;
    if (!id) {
        throw new BadRequestException("Id is required to delete an order",{
            idNotDefined:true

        });
    }

    await this.orderService.deleteOrder(id);
    res.status(204).send();
}

}

