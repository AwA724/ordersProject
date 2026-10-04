import { ID } from "../repository/IRepository";
import { IIdentifiableItem, IItem } from "./item.model";

export interface IOrder{
    getItem():IItem;
    getPrice():number;
    getQuantity():number;
    getId():string;
    
}
export interface IIdentifiableOrderItem extends IOrder,ID{
    getItem():IIdentifiableItem;
}