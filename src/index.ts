import logger from "./util/logger";
import { readCSVFile, writeCSVFile } from "./util/parser";
import { CakeBuilder, IdentifiableCakeBuilder } from "./model/builders/cake.builder";


import { OrderMapper } from "./mappers/Order.mapper";
import { CakeOrderRepository } from "./repository/file/Cake.order";
import config from "./config";
import { open } from "sqlite";
import sqlite3 = require("sqlite3");


import { OrderRepository, OrderRepository as SqliteOrderRepository } from "./repository/sqlite/Order.repository";
import { CakeRepository } from "./repository/sqlite/Cake.order.repository";
import { IdentifiableCake } from "./model/Cake.model";
import { IdentifiableOrderItemBuilder, OrderBuilder } from "./model/builders/Order.builder";
import { ItemCategory } from "./model/item.model";
import { DBMode, RepositoryFactory } from "./repository/Repository.factory";

async function main(){
const path = config.storagePath.csv.cake;
const repository=new CakeOrderRepository(path);
const data= await repository.get("1");
logger.info("list of orders %o",data);

}
main();
async function DBSandBox(){
  const dbOrder= await RepositoryFactory.create(DBMode.SQLITE,ItemCategory.Cake) as OrderRepository;
 await  dbOrder.init();
  //create identifiable cake
  const cake=CakeBuilder.newBuilder().setType("Birthday").setFlavor("Choclate").setFilling("Vanila").setSize(10).setLayers(2).setFrostingType("Buttercream").setFrostingFlavor("Vanilla").setDecorationType("Sprinkles").setDecorationColor("Blue").setCustomMessage("Happy Birthday").setShape("Round").setAllergies("None").setSpecialIngredients("None").setPackagingType("Box").build();
  const idCake=IdentifiableCakeBuilder.newBuilder().setCake(cake).setId("17").build();
  //create identifiable order
  const order=OrderBuilder.newBuilder().setItem(idCake).setPrice(100).setQuantity(1).setId("123").build();
  const idOrder=IdentifiableOrderItemBuilder.newBuilder().setItem(idCake).setOrder(order).build();
 await dbOrder.create(idOrder);
console.log(await dbOrder.get(idOrder.getId()));
}

