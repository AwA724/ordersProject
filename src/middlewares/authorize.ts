import type { Request, Response, NextFunction } from "express";
import { rolePermission } from "../config/roles";
import type { Permission, ROLE } from "../config/roles";
import type { AuthRequest } from "../config/types";
import { AuthenticationFailedException } from "../util/exceptions/AuthenticationException";
import { InsufficientPermissionException, InvalidRoleException } from "../util/exceptions/http/AuthrozationException";
import logger from "../util/logger";

export function hasPermission(permission: Permission) {
    return (req: Request, res: Response, next: NextFunction): void => {
        const user = (req as AuthRequest).user;

        if (!user) {
            throw new AuthenticationFailedException();
        }

        const role = user.role;

        if (!Object.prototype.hasOwnProperty.call(rolePermission, role)) {
            throw new InvalidRoleException(role);
        }

        if (!rolePermission[role].includes(permission)) {
            logger.error('User with role ${role} does not have permission ${permission}'); 
            throw new InsufficientPermissionException()

      
    };
}
}
    export function hasRole(allowedRoles:ROLE[]){
        return (req:Request,res:Response,next:NextFunction)=>{
            const authReq=req as AuthRequest;
            if(!authReq.user){
                throw new AuthenticationFailedException();
            }
            const userRole=authReq.user.role;
            if(!allowedRoles.includes(userRole)){
               
                logger.error('User with role ${userRole} does not have  access to this resource');
                throw new InsufficientPermissionException();
            }
        }
    }

