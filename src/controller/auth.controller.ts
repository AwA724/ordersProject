import { AuthenticationService } from "../services/Authentication.service";
import type { Request, Response } from "express";
import { BadRequestException } from "../util/exceptions/http/BadRequestException";
import { UserRepository } from "../repository/sqlite/UserRepository";
import { UserService } from "../services/UserService";
import { AuthRequest, UserPayload } from "../config/types";
import { toRole } from "../config/roles";
export class AuthenticationController{
    constructor(private authService:AuthenticationService,private userService:UserService){

    }
    async login(req:Request,res:Response){
        const{email,password}=req.body;
        if(!email||!password){
          throw new BadRequestException('Email and password  are required',{
            email:!email,
            password:!password

          });
        }
        try{
         const user=await this.userService.validateUser(email,password);
         const userPayload:UserPayload={userId:user.id,role:toRole(user.role)}
        this.authService.persistAuthentication(res,userPayload);
      
       res.status(200).json({message:'Login successful'});


        }catch(error)
        {

        }
      }

    
    logout(req:Request,res:Response){
      
      this.authService.clearToken(res);
      res.status(200).json({
        message:'Logout successful',
      })

    }
    
}