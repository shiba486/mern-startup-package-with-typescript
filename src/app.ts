// node modules
import express,{Application,Request,Response} from "express"
import cors, { CorsOptions } from "cors"
import cookieParser from "cookie-parser"
import compression from "compression"
import helmet from "helmet";

// custom module
import { config } from "./config";
import { limiter } from "./lib/express-rate-limit";
import { errorMiddleware } from "./middlewares/error.middleware";
import { rootRouter } from "./routes";

const app: Application = express();

app.use(express.json({limit:"10mb"}));
app.use(express.urlencoded({extended:true}))

// configure CORS options
const corsOptions:CorsOptions = {
    origin(origin,callback){
        if(config.NODE_ENV==="production" || !origin || config.FRONTEND_URL){
            callback(null,true)
        }else{
            // Reject from non-white-listed origin
            callback(new Error(`CORS error: ${origin} is not allowed by CORS`))
        }
    }
}
app.use(cors(corsOptions))
app.use(cookieParser());
app.use(compression())
app.use(helmet())
// Apply the rate limiting middleware to all requests.
app.use(limiter)
app.get("/",(req:Request,res:Response)=>{
    res.status(200).json({message:"welcome to library!"})
})

// api router
app.use("/api/v1",rootRouter)
// localhost:5000/api/v1/users/register

app.use(errorMiddleware);

export {app};