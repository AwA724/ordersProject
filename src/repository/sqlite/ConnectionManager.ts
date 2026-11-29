import config from "../../config";
import { Database as SqliteDatabase, open } from "sqlite";
import { Database, Statement } from "sqlite3";
import { DatabaseConnectionExceptions } from "../../util/exceptions/DatabaseConnectionException";
import logger from "../../util/logger";
import sqlite3 from "sqlite3";

export class ConnectionManager {
    private static db: SqliteDatabase<Database, Statement> | null = null;

    private constructor() {}

    public static async getConnection(): Promise<
        SqliteDatabase<Database, Statement>
    > {
        if (this.db === null) {
            try {
                this.db = await open({
                filename: config.storagePath.sqlite.orders,
                driver: sqlite3.Database
            });
            } catch (error:unknown
            ) {
                logger.error("failed to connect to the database ",error as Error);
                
                throw new DatabaseConnectionExceptions("failed to connect to the database",error as Error);

            }
            
            
        }

        return this.db;
    }
}