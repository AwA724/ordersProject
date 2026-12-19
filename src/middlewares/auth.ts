import { NextFunction,Request,Response } from "express";
import { AuthenticationFailedException } from "../util/exceptions/AuthenticationException";
import { AuthenticationService } from "../services/Authentication.service";
import { AuthRequest } from "../config/types";
export function authenticate(req:Request,res:Response,next:NextFunction){
    const authService= new AuthenticationService();
    const token=req.cookies.token;
    const refreshtoken=req.cookies.refreshtoken;
    if(!token){
         if(refreshtoken){
            const newToken=authService.refreshtoken(refreshtoken);
            authService.setTokenIntoCookie(res,newToken);

            
        }
        throw new AuthenticationFailedException();
       
    }
    //verifiy token
    const payload=authService.verifiy(token);
   (req as AuthRequest).user = payload;
   next();
}