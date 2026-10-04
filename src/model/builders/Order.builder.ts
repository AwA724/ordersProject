import { IIdentifiableItem, IItem } from "../item.model";
import { IdentifiableOrderItem, Order } from "../Order.model";

export class OrderBuilder {
    private item!: IItem;
    private price!: number;
    private quantity!: number;
    private id!: string;
    public static newBuilder():OrderBuilder{
        return new OrderBuilder();
    }

    setItem(item: IItem): this {
        this.item = item;
        return this;
    }

    setPrice(price: number): this {
        this.price = price;
        return this;
    }

    setQuantity(quantity: number): this {
        this.quantity = quantity;
        return this;
    }

    setId(id: string): this {
        this.id = id;
        return this;
    }

    build(): Order {
        return new Order(this.item, this.price, this.quantity, this.id);
    }

}
export class IdentifiableOrderItemBuilder{
    private item!:IIdentifiableItem;
    private order!:Order;
    
    static newBuilder():IdentifiableOrderItemBuilder{
        return new IdentifiableOrderItemBuilder();
    }
    setItem(item:IIdentifiableItem):IdentifiableOrderItemBuilder{
        this.item=item;
        return this
    }
  setOrder(order:Order):IdentifiableOrderItemBuilder{
    this.order=order;
    return this
  }
    build():IdentifiableOrderItem{
        if(!this.item||!this.order){
            throw new Error("Missin required properties to build an IdentifialeOrder");
        }
    
return new IdentifiableOrderItem(this.item,this.order.getPrice(),this.order.getQuantity(),this.order.getId());
    }
}