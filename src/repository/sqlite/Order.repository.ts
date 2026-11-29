
import { open } from "sqlite";
import sqlite3 from "sqlite3";

import { id, Initializable, IRepository } from "../IRepository";
import { IIdentifiableOrderItem } from "../../model/IOrder";
import { IIdentifiableItem } from "../../model/item.model";

import logger from "../../util/logger";
import config from "../../config";

import {
    DbException,
    InitializationException
} from "../../util/exceptions/repositoryExceptions";

import { ConnectionManager } from "./ConnectionManager";
import { SQLiteOrder, SQLiteOrderMapper } from "../../mappers/Order.mapper";

// SQL QUERIES

const CREATE_TABLE = `
    CREATE TABLE IF NOT EXISTS "order" (
        id TEXT PRIMARY KEY,
        quantity INTEGER NOT NULL CHECK (quantity > 0),
        price REAL NOT NULL CHECK (price > 0),
        item_category TEXT NOT NULL,
        item_id TEXT NOT NULL
    );
`;

const INSERT_ORDER = `
    INSERT INTO "order" (
        id, quantity, price, item_category, item_id
    )
    VALUES (?, ?, ?, ?, ?);
`;

const SELECT_BY_ID = `
    SELECT * FROM "order" WHERE id = ?;
`;

const SELECT_ALL = `
    SELECT * FROM "order" WHERE item_category = ?;
`;

const DELETE_ID = `
    DELETE FROM "order" WHERE id = ?;
`;

const UPDATE_ID = `
    UPDATE "order"
    SET quantity = ?, price = ?, item_category = ?, item_id = ?
    WHERE id = ?;
`;

export class OrderRepository
    implements IRepository<IIdentifiableOrderItem>, Initializable {

    constructor(
        private readonly itemRepository:
            IRepository<IIdentifiableItem> & Initializable
    ) {}

    // 1. INITIALIZE DATABASE
    async init(): Promise<void> {
        try {
            console.log("INIT 1: Opening SQLite");

            const db = await open({
                filename: config.storagePath.sqlite.orders,
                driver: sqlite3.Database
            });

            console.log("INIT 2: Database opened");

            try {
                await db.exec(CREATE_TABLE);
            } finally {
                await db.close();
            }

            console.log("INIT 3: Order table initialized");

            await this.itemRepository.init();

            console.log("INIT 4: Item repository initialized");

            logger.info("Order repository initialized");

        } catch (error: unknown) {
            console.error("INITIALIZATION ERROR:", error);

            logger.error(
                "Failed to initialize Order repository: %o",
                error
            );

            throw new InitializationException(
                "Failed to initialize Order repository",
                error as Error
            );
        }
    }

    // 2. CREATE ORDER
    async create(order: IIdentifiableOrderItem): Promise<id> {
        const conn = await ConnectionManager.getConnection();

        try {
            await conn.exec("BEGIN TRANSACTION");

            const itemId = await this.itemRepository.create(
                order.getItem()
            );

            await conn.run(INSERT_ORDER, [
                order.getId(),
                order.getQuantity(),
                order.getPrice(),
                order.getItem().getCategory(),
                itemId
            ]);

            await conn.exec("COMMIT");

            return order.getId();

        } catch (error: unknown) {
            await conn.exec("ROLLBACK").catch(rollbackError => {
                logger.error("Rollback failed: %o", rollbackError);
            });

            logger.error("Failed to create order: %o", error);

            throw new DbException(
                "Failed to create order",
                error as Error
            );
        }
    }

    // 3. GET ORDER BY ID
    async get(orderId: id): Promise<IIdentifiableOrderItem> {
        try {
            const conn = await ConnectionManager.getConnection();

            const result = await conn.get<SQLiteOrder>(
                SELECT_BY_ID,
                orderId
            );

            if (!result) {
                throw new Error(
                    `Order with ID ${orderId} not found`
                );
            }

            const item = await this.itemRepository.get(result.item_id);

            return new SQLiteOrderMapper().map({
                data: result,
                item: item as IIdentifiableItem
            });

        } catch (error: unknown) {
            logger.error(
                "Failed to get order %s: %o",
                orderId,
                error
            );

            throw new DbException(
                `Failed to get order ${orderId}`,
                error as Error
            );
        }
    }

    // 4. GET ALL ORDERS
    async getAll(): Promise<IIdentifiableOrderItem[]> {
        try {
            console.log("REPO 1: Fetching all orders");

            const conn = await ConnectionManager.getConnection();

            const items = await this.itemRepository.getAll();

            if (items.length === 0) {
                return [];
            }

            const orders = await conn.all<SQLiteOrder[]>(
                SELECT_ALL,
                items[0].getCategory()
            );

            const mapper = new SQLiteOrderMapper();

            return orders.map(order => {
                const item = items.find(
                    item => item.getId() === order.item_id
                );

                if (!item) {
                    throw new Error(
                        `Item ${order.item_id} not found for order ${order.id}`
                    );
                }

                return mapper.map({
                    data: order,
                    item
                });
            });

        } catch (error: unknown) {
            logger.error("Failed to get all orders: %o", error);

            throw new DbException(
                "Failed to get all orders",
                error as Error
            );
        }
    }

    // 5. UPDATE ORDER
    async update(order: IIdentifiableOrderItem): Promise<void> {
        try {
            const conn = await ConnectionManager.getConnection();

            await conn.run(UPDATE_ID, [
                order.getQuantity(),
                order.getPrice(),
                order.getItem().getCategory(),
                order.getItem().getId(),
                order.getId()
            ]);

        } catch (error: unknown) {
            logger.error(
                "Failed to update order %s: %o",
                order.getId(),
                error
            );

            throw new DbException(
                `Failed to update order ${order.getId()}`,
                error as Error
            );
        }
    }

    // 6. DELETE ORDER
    async delete(id: id): Promise<void> {
        try {
            const conn = await ConnectionManager.getConnection();
            conn.exec("BEGIN TRANSACTION");
            const itemId=(await this.get(id)).getItem().getId();
            await conn.run(DELETE_ID, id);
            conn.exec("COMMIT");

        } catch (error: unknown) {
            logger.error(
                "Failed to delete order %s: %o",
                id,
                error
            );

            throw new DbException(
                `Failed to delete order ${id}`,
                error as Error
            );
        }
    }
}
