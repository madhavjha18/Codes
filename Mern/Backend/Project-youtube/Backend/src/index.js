// This will work fine but for the sake of consistancy we use different approach
// require('dotenv').config({path: './env'})

import dotenv from "dotenv"
import ConnectDB from "./db/index.db.js";
import { app } from "./app.js";

dotenv.config({
    path : "./.env"
})

const PORT = process.env.PORT || 8000;

ConnectDB()
.then(()=>{
    app.listen(PORT, ()=>{
        console.log(`Server is running on: http://localhost/${PORT}`);
    })
})
.catch((error)=>{
    console.log("MongoDB connection failed :( ",error);
})


/*
// db related code is moved in db/index.js

import mongoose from "mongoose";
import { DB_NAME } from "../constraints";

import express from "express"
const app = express()
;(async () => {
    try {
        // By giving /DB_NAME Database will be created if it does not exist and if it exist it will only put in that database
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        app.on("errror", (error) => {
            console.log("ERRR: ", error);
            throw error
        })

        app.listen(process.env.PORT, () => {
            console.log(`App is listening on port ${process.env.PORT}`);
        })
    } catch (error) {
        console.log("Error :", error);
        throw error;
    }
})()

*/