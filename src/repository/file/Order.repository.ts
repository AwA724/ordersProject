import { IOrder } from "../../model/IOrder";
import { InvalidItemException, ItemNotFoundExceptions } from "../../util/exceptions/repositoryExceptions";
import logger from "../../util/logger";
import { id, IRepository } from "../IRepository";

export abstract class OrderRepository implements IRepository<IOrder>{

   abstract load(): Promise<IOrder[]>;
   abstract save(orders: IOrder[]): Promise<void>;
   



    


    async create(item: IOrder): Promise<id> {
        if(!item){
            throw new InvalidItemException("Order canoont be empty");
        }
    const orders=await this.load();
    const id=orders.push(item);
    await this.save(orders);
    logger.info("successfully save the order")
    return String(id);
    
    }
    async get(id: id): Promise<IOrder> {
    const order=await this.load();
    const foundorder=order.find(o=>o.getId()===id);
    if(!foundorder){
        logger.error("failed to find the order with %s id",id);
        
        
        throw new ItemNotFoundExceptions("falied to find the element");

    }
    return foundorder;
        
    }
    async getAll(): Promise<IOrder[]> {
        logger.info("Retrieving %d element");
        return await this.load();

    }
   async update(item: IOrder): Promise<void> {
    if(!item){
        throw new InvalidItemException("Order cannot be null");
    }
    const orders= await this.load();
    const index=orders.findIndex(o=>o.getId()===item.getId());
    if(index===-1){
    logger.error("Order cannot be null");
    }
    orders[index]=item;
    await this.save(orders);
        
    }
    async delete(id:id): Promise<void> {
      
        const orders = await this.load();
        const index = orders.findIndex((order) => order.getId() === id);

        if (index === -1) {
            logger.error("Failed to find the order with %s id", id);
            throw new ItemNotFoundExceptions("Failed to find the order");
        }

        orders.splice(index, 1);
        await this.save(orders);
        logger.info("Successfully deleted the order with %s id", id);
    }
    
    
}
