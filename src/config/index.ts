import dotenv from 'dotenv';
import path from 'path';
import { DBMode } from './types';
import {StringValue} from "ms";
import ms from 'ms';


dotenv.config({ path: path.join(__dirname, '../.env') });
export default {
    logsDir:process.env.LOG_DIR || './logs',
    isDev:process.env.NODE_ENV === 'development',
    isProduction:process.env.NODE_ENV==="production",
    storagePath:{
    csv:{
        cake:"src/data/cake order.csv"
    },
    sqlite:{
        orders:"src/Data/orders.db"
    }
    
    },
    port:process.env.PORT?parseInt(process.env.PORT):3000,
    host:process.env.HOST || 'localhost',
    dbMode:DBMode.SQLITE,
    auth: 
    {secretKey:process.env.JWT_SECRET_KEY||"secret_123456780",
        tokenExpiration:(process.env.TOKEN_EXPIRATION||"1h") as StringValue,
        refreshTokenExpiration:(process.env.REFRESH_TOKEN_EXPIRATION||"7D") as StringValue,
        

    }


}