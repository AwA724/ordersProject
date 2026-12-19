import { Database } from "sqlite";
import { id, InitializableRepository } from "../IRepository";

import { User } from "../../model/User";
import { ConnectionManager } from "./ConnectionManager";
import { toRole } from "../../config/roles";

export class UserRepository implements InitializableRepository<User>{
    private db: Database | null = null;
    
  


    async create(user: User): Promise<id> {
        if(!this.db){
            throw new Error("Database connection is not initialized.");
        }try{
     const userId=user.id;
     
        await this.db.run('INSERT INTO users (id,name,email,password,role) VALUES(?,?,?,?,?)',user.id,user.name,user.email,user.password,user.role);
        return userId;
        }
        catch(error:unknown){   
            throw new Error(`Failed to create user: ${ (error as Error).message }`);


        }
    }
    async get(id: id): Promise<User> {
        if(!this.db){
            throw new Error("Database connection is not initialized.");
        }
        try{
            const user=await this.db.get('SELECT * FROM users WHERE id = ?', id);
            if(!user){
                throw new Error(`User with id ${id} not found.`);
            }
            return new User(user.id, user.name, user.email, user.password,toRole(user.role));
        } catch (error) {
            throw new Error(`Failed to get user: ${error as Error}.message}`);
        }
    }
    async getAll(): Promise<User[]> {
        if(!this.db){
            throw new Error('Database Not initialized');
        }
        try{
            const users=await this.db.all('SELECT * FROM users');
            return users.map(user=>new User(user.name,user.email,user.password,user.id,toRole(user.role)));

        }catch(error){
            throw new Error(`Failed to get all users:${(error as Error).message}`);
        }
    }
    async update(user: User): Promise<void> {
        if(!this.db){
            throw new Error("Database connection is not initialized.");

        }
        try{
            const userId=user.id;
            const result=await this.db.run('UPDATE users SET name=?, email=?, password=?,role=? WHERE id=?',user.name,user.email,user.password,userId,toRole(user.role) );
            if(result.changes===0){
                throw new Error(`User with id ${userId} not found.`);
            }

        }
        catch(error){
            throw new Error(`Failed to update user: ${(error as Error).message}`);
        }
    }
    async delete(id: id): Promise<void> {
        if(!this.db){
            throw new Error('Database connection is not initialized.');
        }
        try{
            const result=await this.db.run('DELETE FROM users WHERE id=?', id);
            if(result.changes===0){
                throw new Error(`User with id ${id} not found.`);
            }

        } catch(error){
            if((error as Error).message==='User Not Found'){
                throw new Error(`User with id ${id} not found.`);
            }
            throw new Error(`Failed to delete user: ${(error as Error).message}`);
        }
    }

    async init(): Promise<void> {
        this.db = await ConnectionManager.getConnection();
        await this.db.exec(`
            CREATE TABLE IF NOT EXISTS users (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password TEXT NOT NULL
            );
        `);
        const tableInfo = await this.db.all(
  "PRAGMA table_info(users)"
);
const roleColumnExists = tableInfo.some(
  column => column.name === "role"
);
if (!roleColumnExists) {
  await this.db.exec(
    "ALTER TABLE users ADD COLUMN role TEXT DEFAULT 'user'"
  );
}

    }
    async getByEmail(email:string):Promise<User>{
        if(!this.db){
            throw new Error('Database not initialized');

        }
        const user=await this.db.get('SELECT * FROM users WHERE email=?', email);
        if(!user){
            throw new Error(`User with email ${email} not found.`);
        }
        return new User(user.id, user.name, user.email, user.password);
    }
  
}
export async function createUserRepository(): Promise<UserRepository> {
    const userRepository = new UserRepository();
    await userRepository.init();
    return userRepository;
}
