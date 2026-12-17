import { UserService } from "../services/UserService";
import type { Request, Response } from "express";
import { BadRequestException } from "../util/exceptions/http/BadRequestException";
import { User } from "../model/User";
import { generateUUID } from "../util";
import { ServiceException } from "../util/exceptions/ServiceException";
import { NotfoundException } from "../util/exceptions/http/NotFoundException";
import { toRole } from "../config/roles";

export class UserController{
    private userService:UserService;
    constructor(userService:UserService){
        this.userService=userService;
    }
async getAllUsers(req:Request,res:Response):Promise<void>{
    try{
        const user=await this.userService.getAllUsers();
        res.status(200).json(user);


    }catch(error){
        res.status(500).json({message:'Error fetching user',error});
    }
    
}
async createUser(req:Request,res:Response):Promise<void>{
    try{
        const {name,email,password}=req.body;
        if(!name||!email||!password){
            throw new BadRequestException('Name,email and password are required',{
                name:!name,
                email:!email,
                password:!password,
                
            }); 
        } 
        const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)){
           res.status(400).json({message:'Invalid email format'});
           return;
        }
        const newUser=new User(name,email,password,generateUUID('user'),toRole('user'));
        const userId=await this.userService.createUser(newUser);
        try{
            const createdUser=await this.userService.getUserById(userId);
            res.status(201).json(createdUser);
        }
        catch(error){
            res.status(500).json({message:'Error creating user',error});
        }

    }catch(error){
        res.status(500).json({message:'Error creating user',error});


    }
}
async updateUser(req:Request,res:Response):Promise<void>{
    try{
        const {id,name,email,password}=req.body;
        if(!id||!name||!email||!password){
            throw new BadRequestException('Id,name,email and password are required',{
                id:!id,
                name:!name,
                email:!email,
                password:!password,
            });
        }



    try{
    const existingUser=await this.userService.getUserById(id);
    const updatedUser= new User(name||existingUser.name,email||existingUser.email,password||existingUser.password,id,toRole(existingUser.role));
    await this.userService.updateUser(updatedUser);
    }catch(error){
    res.status(500).json({message:'Error updating User',error});

    }

    }
    
    
    catch(error){
    res.status(500).json({message:'Error updating user',error});
} 
}
async deleteUser(req:Request,res:Response):Promise<void>{
    try{
        const id=req.params.id;
        try{
            if (typeof id !== "string" || id.trim() === "") {
  res.status(400).json({ message: "A single user ID is required" });
  return;
}


            await this.userService.deleteUser(id);
            res.status(204).send();

        }catch(error){
            if((error as Error).message==='User Not Found'){
                throw new NotfoundException();
            }else{
                
                res.status(500).json({message:'Error deleting user',error});
            }
        
        }

    }catch(error){
        throw new ServiceException('Error deleting user');

    }
 
}
async getUserById(req:Request,res:Response):Promise<void>{
    
}
}