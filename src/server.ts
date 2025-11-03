// node module
import http from "node:http"

// custom module
import { app } from "./app";
import { config } from "./config";
import { logger } from "./lib/winston";
import { connectToDatabase, disconnectFromDatabase } from "./lib/mongoose";


const server = http.createServer(app);
const port = config.PORT || 3000;


(async()=>{
    try {
        // database call
        await connectToDatabase();
        // start the server
         server.listen(port,()=>{
            logger.info(`Server running on http:localhost:${port}`);
            
        })
    } catch (err) {
       logger.error("Failed to start the server",err);
        if(config.NODE_ENV==="production"){
            process.exit(1)
        }
    }
})()


const handleServerShutdown = async()=>{
    try {
        await disconnectFromDatabase();
        logger.warn("Server SHUTDOWN");
        process.exit(0)
    } catch (err) {
        logger.warn("Error during shutdown",err)
    }
}

process.on("SIGTERM",handleServerShutdown);
process.on("SIGINT",handleServerShutdown);