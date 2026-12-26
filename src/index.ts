console.log("INDEX FILE STARTED");
import config from "./config";
import express from "express";
import logger from "./util/logger";
import helmet from "helmet";
import bodyParser from "body-parser";

import routes from "./routes";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swagger";
import userSwaggerSpec from "./userSwagger";
import { HttpException } from "./util/exceptions/http/HttpException";
import { authenticate } from "./middlewares/auth";
import { requestLogger } from "./middlewares/requestLogger";


const app = express();
console.log("HELLO! Express app was created");
// add middleware
app.use(requestLogger);


app.use(authenticate);

// 1. SECURITY
app.use(helmet());

// 2. BODY PARSING
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));


// 4. SWAGGER DOCUMENTATION
app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);
app.use(
    "/user-api-docs",
    swaggerUi.serve,
    swaggerUi.setup(userSwaggerSpec)
);

// 5. API ROUTES
app.use("/", routes);

// 6. HANDLE UNKNOWN ROUTES (404)
app.use((req, res) => {
    res.status(404).json({
        error: "Not Found"
    });
});

// 7. GLOBAL ERROR HANDLER
app.use((
    err: unknown,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
) => {
    if (err instanceof HttpException) {
        const httpException = err as HttpException;

        logger.error("%s [%d]\"%s\"%o",HttpException.name,httpException.status,httpException.details
        );

        res.status(httpException.status).json({
            message:httpException.message,
            details:httpException.details||undefined
        });

    } else {
        logger.error("Internal Server Error");

        res.status(500).json({
            error: "Internal Server Error"
        });
    }
});

// 8. START EXPRESS SERVER
app.listen(config.port, config.host, () => {
    console.log(
        `Server is running on http://${config.host}:${config.port}`
    );
});
