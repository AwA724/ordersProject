import jwt from 'jsonwebtoken';
import config from '../config';
import { TokenPayload, UserPayload } from '../config/types';
import { InvalidTokenException, TokenExpiredException } from '../util/exceptions/AuthenticationException';
import type { Response } from "express";
import { ServiceException } from '../util/exceptions/ServiceException';
import logger from '../util/logger';
import ms from 'ms';

export class AuthenticationService{
    constructor(private secretKey=config.auth.secretKey,
        private tokenExpiration=config.auth.tokenExpiration,
        private refreshTokenExpiration=config.auth.tokenExpiration

    ){

    }
    
generateToken(payload:UserPayload): string {
        return jwt.sign(
                { userId:payload.userId,
                role:payload.role


                },           // Payload: Contains the user's ID
                this.secretKey,       // Secret Key: Used for signing
                { expiresIn: this.tokenExpiration } // Options: Sets expiration time
        );
}
generateRefreshToken(payload:UserPayload):string{
    return jwt.sign({payload},this.secretKey,{
        expiresIn:this.refreshTokenExpiration
    });
}
setRefreshTokenIntoCookie(res:Response,token:string){
    res.cookie('refresh_token',token,{
        httpOnly:true,
        secure:config.isProduction,
        maxAge:ms(this.refreshTokenExpiration)
    })

}
cleanToken(res:Response){
    res.clearCookie('token');
res.clearCookie('refresh_token');
}
verifiy(token:string):UserPayload{
    try{
        return jwt.verify(token,this.secretKey) as UserPayload
    }
    catch(error)
    {
        logger.error('Taken verification failed ',error);
        
        if(error instanceof jwt.TokenExpiredError){
            throw new TokenExpiredException();
        }
        if(error instanceof jwt.JsonWebTokenError){
            throw new InvalidTokenException();
        }
        throw new ServiceException('Token verification failed');
    }
}
refreshtoken(refreshtoken:string){
const payload=this.verifiy(refreshtoken);
if(!payload){
    throw new InvalidTokenException();
    
}
return this.generateToken(payload);
}
setTokenIntoCookie(res: Response, token: string) {
  res.cookie("token", token, {
    httpOnly: true,
    secure: config.isProduction,
    maxAge: ms(this.tokenExpiration)
  });
}


clearToken(res:Response){
    res.clearCookie('token');
}
persistAuthentication(res:Response,payload:UserPayload){
      const token=this.generateToken(payload);
      const refreshtoken=this.generateRefreshToken(payload);
      this.setTokenIntoCookie(res,token);
      this.setRefreshTokenIntoCookie(res,refreshtoken);
      
    }
}