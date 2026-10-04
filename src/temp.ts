interface Handler{
    handle():void;
    setnextHandler(handler:Handler):void;

}
class LoggerHandler implements Handler{
    private nextHandler: Handler|null = null;
    constructor(s: string){}
    handle(): void {
        console.log('Log something');
        if(this.nextHandler){
            this.nextHandler.handle();
        }
        
    }
    setnextHandler(handler: Handler): void {
        this.nextHandler = handler;
    }

}