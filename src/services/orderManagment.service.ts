import config from "../config";
import { IIdentifiableOrderItem } from "../model/IOrder";
import { ItemCategory } from "../model/item.model";

import { IRepository } from "../repository/IRepository";
import { RepositoryFactory } from "../repository/Repository.factory";
import { generateUUID } from "../util";
import { BadRequestException } from "../util/exceptions/http/BadRequestException";
import { NotfoundException } from "../util/exceptions/http/NotFoundException";


export class OrderManagementService {
  // Define properties and methods for the OrderManagementService class here
  //create an order
  public async createOrder(order: IIdentifiableOrderItem): Promise<IIdentifiableOrderItem> {
    this.validateOrder(order);
    const id=generateUUID("order"); // Generate a unique ID for the order
     // Logic to create an order
    //persist the new order
   const repo=await  RepositoryFactory.create(config.dbMode,order.getItem().getCategory());
  await repo.create(order);
   return order;
    

    // Logic to create an order
  }
  //get order
  public async getOrder(id: string): Promise<IIdentifiableOrderItem> {
    const categories = Object.values(ItemCategory);
    for (const category of categories) {
     const repo=await RepositoryFactory.create(config.dbMode,ItemCategory.Cake);
     const order=await repo.get(id);
     
    }
    throw new NotfoundException(`Order with id ${id} not found`);
    
  } 
  public async updateOrder(order: IIdentifiableOrderItem): Promise<void> {
    this.validateOrder(order);
    const repo=await RepositoryFactory.create(config.dbMode,order.getItem().getCategory());
     await repo.update(order);
  }
  //get total revenue
  public async getTotalRevenue():Promise<number>{
    const orders=await this.getAllOrders();
    const revenues=orders.map(order=>order.getPrice()*order.getQuantity());
    let total=0;
    for(const revenue of revenues){
        total+=revenue;
    }
    return total;
  }
  //get total order
  public async getTotalOrders():Promise<number>{
    const orders=await this.getAllOrders();
    return orders.length;

  }
//Delte order
public async deleteOrder(id:string):Promise<void>{
    const categories = Object.values(ItemCategory);
    for(const category of categories){
        const repo=await this.getRepo(category)
        const order=await repo.get(id);
        if(order){
            await repo.delete(id);
            return;
        }


    }
    throw new NotfoundException("Order with ID " + id + " not found");

}
//Get All orders

public async getAllOrders(): Promise<IIdentifiableOrderItem[]> {
    console.log("SERVICE 1: Started getAllOrders");

    const categories = Object.values(ItemCategory);
    const allOrders: IIdentifiableOrderItem[] = [];

    console.log("SERVICE 2: Categories =", categories);

    for (const category of categories) {
        console.log("SERVICE 3: Creating repo for", category);

        const repo = await this.getRepo(category);

        console.log("SERVICE 4: Repository ready for", category);

        const orders = await repo.getAll();

        console.log("SERVICE 5: Orders received =", orders.length);

        allOrders.push(...orders);
    }

    console.log("SERVICE 6: Returning all orders");
    return allOrders;
}

private async getRepo(category: ItemCategory): Promise<IRepository<IIdentifiableOrderItem>>{

return await RepositoryFactory.create(config.dbMode,category);

    
}
private async validateOrder(order:IIdentifiableOrderItem):Promise<void>{
if(!order.getItem()||order.getPrice()<=0||order.getQuantity()<=0){
  const details={
    ItemNotDefined:!order.getItem(),
    PriceNegative:order.getPrice(),
    QuantityNegative:order.getQuantity()<=0

  }
   

}
 throw new BadRequestException("invalid order:item,price,and quantity must be valid")
}
}
