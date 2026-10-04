import { Database } from "sqlite3";
import { open } from "sqlite";

import { IdentifiableCake } from "../../model/Cake.model";
import {
    DbException,
    InitializationException,
    ItemNotFoundExceptions
} from "../../util/exceptions/repositoryExceptions";
import logger from "../../util/logger";
import config from "../../config"; // Change this path if necessary

import {
    id,
    Initializable,
    IRepository
} from "../IRepository";
import { ConnectionManager } from "./ConnectionManager";
import { ItemCategory } from "../../model/item.model";
import { SQLiteCake, SQLiteCakeMapper } from "../../mappers/Cake.mapper";
const tableName=ItemCategory.Cake;
const CREATE_TABLE = `
    CREATE TABLE IF NOT EXISTS ${tableName} (
        id TEXT PRIMARY KEY,
        type TEXT NOT NULL,
        flavor TEXT NOT NULL,
        filling TEXT NOT NULL,
        size INTEGER NOT NULL,
        layers INTEGER NOT NULL,
        frostingType TEXT NOT NULL,
        frostingFlavor TEXT NOT NULL,
        decorationType TEXT NOT NULL,
        decorationColor TEXT NOT NULL,
        customMessage TEXT NOT NULL,
        shape TEXT NOT NULL,
        allergies TEXT NOT NULL,
        specialIngredients TEXT NOT NULL,
        packagingType TEXT NOT NULL
    );
`;
const INSERT_CAKE = `
    INSERT INTO ${tableName} (
        id,
        type,
        flavor,
        filling,
        size,
        layers,
        frostingType,
        frostingFlavor,
        decorationType,
        decorationColor,
        customMessage,
        shape,
        allergies,
        specialIngredients,
        packagingType
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
`;
const SELECT_BY_ID=`SELECT * FROM ${tableName} WHERE id=?`;
const SELECT_ALL=`SELECT * FROM ${tableName}`;
const DELETE_ID=`DELETE FROM ${tableName} WHERE id=?`;
const UPDATE_ID=`UPDATE ${tableName} SET type=?, flavor=?, filling=?, size=?, layers=?, frostingType=?, frostingFlavor=?, decorationType=?, decorationColor=?, customMessage=?, shape=?, allergies=?, specialIngredients=?, packagingType=? WHERE id=?`;

export class CakeRepository
    implements IRepository<IdentifiableCake>, Initializable {
        constructor(){

        }

    async init(): Promise<void> {
        try {
          const conn=await ConnectionManager.getConnection();
          await conn.exec(CREATE_TABLE);

            

            logger.info("Cake table initialized");
        } catch (error: unknown) {
            const originalError = error as Error;

            logger.error(
                "Failed to initialize Cake table",
                originalError
            );

            throw new InitializationException(
                "Failed to initialize Cake table",
                originalError
            );
        }
    } // This closing brace was missing

    async create(item: IdentifiableCake): Promise<id> {
        try {
            const conn = await ConnectionManager.getConnection();
            

            await conn.run(INSERT_CAKE, [
                item.getId(),
                item.getType(),
                item.getFlavor(),
                item.getFilling(),
                item.getSize(),
                item.getLayers(),
                item.getFrostingType(),
                item.getFrostingFlavor(),
                item.getDecorationType(),
                item.getDecorationColor(),
                item.getCustomMessage(),
                item.getShape(),
                item.getAllergies(),
                item.getSpecialIngredients(),
                item.getPackagingType()
            ]);

            return item.getId();
        } catch (error: unknown) {
            const originalError = error as Error;
            logger.error("Failed to create cake", originalError);
            throw new DbException("Failed to create cake", originalError);
        }
    }

    async get(id: id): Promise<IdentifiableCake> {
         try {
    const conn=await ConnectionManager.getConnection();
    const result=await conn.get<SQLiteCake>(SELECT_BY_ID,id);

    if(!result){
        throw new ItemNotFoundExceptions("Cake of id"+id+"not found");
    }
    return new SQLiteCakeMapper().map(result);
  } catch (error) {
    logger.error("Failed to get and order of id%s %o",id,error as Error);
    throw new DbException("Failed to get an cake of id "+id,error as Error);
  }
    }

    async getAll(): Promise<IdentifiableCake[]> {
                 try {
    const conn=await ConnectionManager.getConnection();
    const result=await conn.all<SQLiteCake[]>(SELECT_ALL);
    const mapper=new SQLiteCakeMapper();
    return result.map((cake)=>mapper.map(cake));

    
  } catch (error) {
    logger.error("Failed to get all cakes");
    throw new DbException("Failed to get all cakes", error as Error);
  }

    }

    async update(item: IdentifiableCake): Promise<void> {
        try{
            const conn=await ConnectionManager.getConnection();
            await conn.run(UPDATE_ID,[
                item.getType(),
                item.getFlavor(),
                item.getFilling(),
                item.getSize(),
                item.getLayers(),
                item.getFrostingType(),
                item.getFrostingFlavor(),
                item.getDecorationType(),
                item.getDecorationColor(),
                item.getCustomMessage(),
                item.getShape(),
                item.getAllergies(),
                item.getSpecialIngredients(),
                item.getPackagingType(),
                item.getId()
            ]);
        }
        catch(error){  
            logger.error("Failed to update a cake of id %s %o", item.getId(), error as Error);  
            throw new DbException("Failed to update cake of id " + item.getId(), error as Error);
        }
    }
    

    async delete(id: id): Promise<void> {
        try{ const conn=await ConnectionManager.getConnection();
            const result=await conn.run(DELETE_ID,id);
        } catch (error) {
            logger.error("Failed to delete a cake of id %s %o", id, error as Error);
            throw new DbException("Failed to delete cake of id " + id, error as Error);
        }
    }
    }
