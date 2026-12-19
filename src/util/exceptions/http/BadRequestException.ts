

export class BadRequestException extends HttpException{
    constructor(message:string="Bad request",details?:Record<string,unknown>){
        super(400,message,details);
        this.name="BadRequestException";
    }
}