import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express();

app.use(cors({
    origin : process.env.CORS_ORIGIN,
    credentials : true,
}));

// Limit so that app does not get slow or crash
app.use(express.json({ limit : "16kb", }))

app.use(express.urlencoded({extended : true, limit : "16kb",}))

// to use static files from public folder
app.use(express.static("public"))

// to do crud operation on browser cookies from servers
app.use(cookieParser())

//another way to export
export {app};
//export default app;