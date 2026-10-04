import { open, Database } from "sqlite";
import sqlite3 from "sqlite3";
import { id, Initializable, IRepository } from "../IRepository";
import { IIdentifiableOrderItem, IOrder } from "../../model/IOrder";

import logger from "../../util/logger";
import config from "../../config";
import { DbException, InitializationException } from "../../util/exceptions/repositoryExceptions";
import { ConnectionManager } from "./ConnectionManager";
import { IIdentifiableItem, IItem } from "../../model/item.model";
import { Order } from "../../model/Order.model";
import { SQLiteOrder, SQLiteOrderMapper } from "../../mappers/Order.mapper";
const INSERT_ORDER = `
    INSERT INTO "order" (
        id,
        quantity,
        price,
        item_category,
        item_id
    )
    VALUES (?, ?, ?, ?, ?);
`;
const SELECT_BY_ID=`SELECT * FROM "order" Where id=?`
const CREATE_TABLE=(`
      CREATE TABLE IF NOT EXISTS "order" (
        id INTEGER PRIMARY KEY,
        customer_name TEXT NOT NULL,
        cake_type TEXT NOT NULL,
        quantity INTEGER NOT NULL CHECK (quantity > 0),
        order_date TEXT NOT NULL
      );
    `);
const SELECT_ALL=`SELECT * FROM "order" WHERE item_category=? `;
const DELETE_ID=`DELETE FROM "order" WHERE id=?`;
const UPDATE_ID=`UPDATE "order" SET quantity=?, price=?, item_category=?, item_id=? WHERE id=?`;
export class OrderRepository implements IRepository<IIdentifiableOrderItem>,Initializable {

  
  

  constructor(private readonly itemRepository:IRepository<IIdentifiableItem>& Initializable){  
    

     
  }
  async init(){
    try{
      
    const db=await open({
      filename:config.storagePath.sqlite.orders,
      driver:Database

    });
    await db.exec(CREATE_TABLE);
    await this.itemRepository.init();
    
    logger.info("Order table initialized");
  }
  catch(error:unknown){
    logger.error("failed to inilailze Order table",error as Error);
    throw new InitializationException("failed to  initialize Order table",error as Error);
  }


  }

  

  async  create(order: IIdentifiableOrderItem): Promise<id> {
    let conn=await ConnectionManager.getConnection();
    try {
       
       conn.exec("BEGIN TRANSACTION");

      const item_id= await this.itemRepository.create(order.getItem());
      await conn.run(INSERT_ORDER, [
        order.getId(),
        order.getQuantity(),
        order.getPrice(),
        order.getItem().getCategory(),
        item_id
      ]);
      await conn.exec("COMMIT");

      return order.getId();
      
    } catch (error:unknown) {
      logger.error("failed to create order",error as Error);
      conn &&conn.exec("ROLLBACK");
      
      throw new DbException("failed to create order",error as Error);
      
    }
  }
  async get(id: id): Promise<IIdentifiableOrderItem> {
  try {
    const conn=await ConnectionManager.getConnection();
    const result=await conn.get<SQLiteOrder>(SELECT_BY_ID,id);
    if(!result){
      logger.error("Order of id %s not found",id);
      throw new Error("Order of id"+id+"not found");
    }
    const cake=await this.itemRepository.get(result.item_id);
    return new SQLiteOrderMapper().map({data:result,item:cake as IIdentifiableItem});
    
  } catch (error) {
    logger.error("Failed to get and order of id%s %o",id,error as Error);
    throw new DbException("Failed to get an oder of id "+id,error as Error);
  }
  }
  async getAll(): Promise<IIdentifiableOrderItem[]> {
    try{
      const conn=await ConnectionManager.getConnection();
      const items=await this.itemRepository.getAll();
      if(items.length===0){
        return [];
      }
      const orders=await conn.all<SQLiteOrder[]>(SELECT_ALL,items[0].getCategory());
      const bindorder=orders.map(order=>{
        const item=items.find(item=>item.getId()===order.item_id);
        if(!item){
          
      throw new Error("Item of id "+order.item_id+" not found for order of id "+order.id);
        }
        return{order,item};
      });
      const mapper=new SQLiteOrderMapper();
      const identifiableOrders=bindorder.map(({order,item})=>{
        return mapper.map({data:order,item:item});
      });
      return identifiableOrders;
    } catch(error){
      logger.error("Failed to get all orders %o");
      throw new DbException("Failed to get all orders",error as Error);
    }
  }
  async update(order: IIdentifiableOrderItem): Promise<void> {
    try{ 
      const conn=await ConnectionManager.getConnection();
      await conn.run(UPDATE_ID,[
        order.getQuantity(),
        order.getPrice(),
        order.getItem().getCategory(),
        order.getItem().getId(),
        order.getId()
      ]); 
    }
    catch(error:unknown){
      logger.error("Failed to update order of id %s %o", order.getId(), error as Error);
      throw new DbException("Failed to update order of id " + order.getId(), error as Error);
    }
  }
  async delete(id: id): Promise<void> {
    let conn=await ConnectionManager.getConnection();
    try {
       
       conn.exec("BEGIN TRANSACTION");

      const item_id= await this.itemRepository.delete(id);
      
      await conn.exec("COMMIT");
      conn.run(DELETE_ID,id);
      conn.exec("COMMIT");

      
      
    } catch (error:unknown) {
      logger.error("failed to delete order",error as Error);
      conn &&conn.exec("ROLLBACK");
      
      throw new DbException("failed to delete order",error as Error);
      
    }
    
  }
  



  // ...
}