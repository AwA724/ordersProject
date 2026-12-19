import config from "../config";
import { IOrder } from "../model/IOrder";
import { ItemCategory } from "../model/item.model";
import { CakeOrderRepository } from "./file/Cake.order";
import { Initializable, IRepository } from "./IRepository";
import { CakeRepository } from "./sqlite/Cake.order.repository";
import { OrderRepository } from "./sqlite/Order.repository";


export enum DBMode {
    SQLITE,
    FILE
}

export class RepositoryFactory {
    public static async create(mode: DBMode, category: ItemCategory): Promise<IRepository<IOrder> & Initializable> {
        switch (mode) {
            case DBMode.SQLITE:
                let repository: IRepository<IOrder> & Initializable;
                switch (category) {
                    case ItemCategory.Cake: {
                        const repository: IRepository<IOrder> & Initializable = new OrderRepository(new CakeRepository());
                        return repository;
                    }
                    default:
                        throw new Error("Unsupported category");
                }
         //   case DBMode.FILE:
                switch (category) {
                    case ItemCategory.Cake:
                        return new CakeOrderRepository(config.storagePath.csv.cake);
                    default:
                        throw new Error("Unsupported category");
                }
            default:
                throw new Error("Unsupported database mode");
        }
    }
}


