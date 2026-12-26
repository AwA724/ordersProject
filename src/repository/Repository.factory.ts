import type { IIdentifiableOrderItem } from "../model/IOrder";
import { ItemCategory } from "../model/item.model";
import type { Initializable, IRepository } from "./IRepository";
import { CakeRepository } from "./sqlite/Cake.order.repository";
import { OrderRepository } from "./sqlite/Order.repository";

export enum DBMode {
    SQLITE,
    FILE
}

export class RepositoryFactory {
    public static async create(
        mode: DBMode,
        category: ItemCategory
    ): Promise<IRepository<IIdentifiableOrderItem> & Initializable> {
        if (mode !== DBMode.SQLITE) {
            throw new Error("Unsupported database mode");
        }

        if (category !== ItemCategory.Cake) {
            throw new Error("Unsupported category");
        }

        return new OrderRepository(new CakeRepository());
    }
}