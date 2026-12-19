import { JwtPayload } from "jsonwebtoken";
import { ROLE } from "./roles";
import type { Request as ExpressRequest } from "express";
export enum DBMode {
    SQLITE,
    FILE
}
export interface UserPayload {
    userId:string;
    role:ROLE;
   
}
export interface TokenPayload extends JwtPayload{
    user:UserPayload;
}
export interface AuthRequest extends ExpressRequest{
user?:UserPayload;
}