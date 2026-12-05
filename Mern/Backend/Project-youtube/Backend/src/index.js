// This will work fine but for the sake of consistancy we use different approach
// require('dotenv').config({path: './env'})

import dotenv from "dotenv"
import ConnectDB from "./db/index.js";

dotenv.config({
    path : "./.env"
})

ConnectDB();






/*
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