import { error } from "winston";

export class ItemNotFoundExceptions extends Error{
    constructor(message:string){
        super(message);
        this.name="ItemNotFoundException";


    }
}



    export class InvalidItemException extends Error{
        constructor(message:string){
            super(message);
            this.name="INvalidItemException";
        }
    }
    export class InitializationException extends Error{
        constructor(message:string,error:Error)
        {
            super(message);
            this.name="InitializationException";
            this.stack=error.stack;
            this.message=`${message}:${error.message}`;
        }
    }
export class  DbException extends Error{
    constructor(message:string,error:Error){
        super(message);
        this.name="DbException";
        this.stack=error.stack;
        this.message=`${message}:${error.message}`;
    }

}
