import { Order } from "../../model/Order.model";
import { CSVCakeMapper } from "../../mappers/Cake.mapper";
import { OrderMapper as CSVOrderMapper } from "../../mappers/Order.mapper";
import { readCSVFile, writeCSVFile } from "../../util/parser";
import { OrderRepository } from "./Order.repository";
import { IOrder } from "../../model/IOrder";
import { DbException } from "../../util/exceptions/repositoryExceptions";


// ...



export class CakeOrderRepository extends OrderRepository{
private mapper= new CSVOrderMapper(new CSVCakeMapper());
constructor(private readonly filepath:string){
    super();
}
async save(orders:IOrder[]):Promise<void>{
    try {const header = [
    "id",
    "Type",
    "Flavor",
    "Filling",
    "Size",
    "Layers",
    "Frosting Type",
    "Frosting Flavor",
    "Decoration Type",
    "Decoration Color",
    "Custom Message",
    "Shape",
    "Allergies",
    "Special Ingredients",
    "Packaging Type",
    "Price",
    "Quantity"
];
const rawItem=orders.map(o=>this.mapper.reverseMap(o));
await writeCSVFile(this.filepath,[header,...rawItem]);
        
    } catch (error:unknown) {
        throw new DbException("methos not implemented",error as Error);
        
    }
    



}
   async load():Promise<IOrder[]>{
    try {
        
    } catch (error:unknown) {
        throw new DbException("methos not imlemented",error as Error);
        
    }
const csv= await readCSVFile(this.filepath);

return csv.map(this.mapper.map.bind(this.mapper));
}
}
