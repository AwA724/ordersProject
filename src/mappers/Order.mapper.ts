import { IMapper } from "./IMapper";
import { IIdentifiableOrderItem, IOrder } from "../model/IOrder";
import { CSVCakeMapper } from "./Cake.mapper";
import { IdentifiableOrderItemBuilder, OrderBuilder } from "../model/builders/Order.builder";
import { IIdentifiableItem, IItem } from "../model/item.model";
import { Cake, IdentifiableCake } from "../model/Cake.model";
import { IdentifiableOrderItem } from "../model/Order.model";

export class OrderMapper implements IMapper<string[], IOrder> {
    constructor(private itemMapper:IMapper<string[],IItem>){
        

    }
    map(data: string[]): IOrder {
        const item=this.itemMapper.map(data);
        

        return new OrderBuilder()
            .setItem(item)
            .setPrice(parseInt(data[data.length-2]))
            .setQuantity(parseInt(data[data.length-1]))
            .setId(data[0])
            .build();
    }

    reverseMap(data: IOrder): string[] {
        return [data.getId(),
            ...this.itemMapper.reverseMap(data.getItem()),
            String(data.getPrice()),
            String(data.getQuantity())
        ];
    }
}
export interface SQLiteOrder{
    id:string;
    quantity:number;
    price:number;
    item_category:string;
    item_id:string;

}
export class SQLiteOrderMapper implements IMapper<{data:SQLiteOrder,item:IIdentifiableItem},IIdentifiableOrderItem>{
    map({data,item}:{data:SQLiteOrder,item:IIdentifiableItem}):IdentifiableOrderItem{
        const order=OrderBuilder.newBuilder().setId(data.id).setPrice(data.price).setQuantity(data.quantity).setItem(item).build()
        return IdentifiableOrderItemBuilder.newBuilder().setOrder(order).setItem(item).build();
    }
    reverseMap(data:IdentifiableOrderItem):{data:SQLiteOrder,item:IIdentifiableItem}{
        return{
            data:{
                id:data.getId(),
                price:data.getPrice(),
                quantity:data.getQuantity(),
                item_category:data.getItem().getCategory(),
                item_id:data.getItem().getId()
            },
            item:data.getItem()
        }
        

    }

    }
    export class JasonRequestOrderMapper implements IMapper<any,IdentifiableOrderItem>{

        constructor(private itemMapper:IMapper<any,IIdentifiableItem>){

        }
        map(data: any): IdentifiableOrderItem {
            if(!data.item){
                throw new Error("Item is required");
            }
            const item=this.itemMapper.map(data.item);
            const order=OrderBuilder.newBuilder().setId(data.id).setPrice(data.price).setQuantity(data.quantity).setItem(item).build();
            return IdentifiableOrderItemBuilder.newBuilder().setOrder(order).setItem(item).build();
        }
        reverseMap(data: IdentifiableOrderItem) {
            return {
                category:data.getItem().getCategory(),
                ...data
            }
        }
        
    }
        
    


