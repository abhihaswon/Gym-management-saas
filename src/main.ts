import express from "express"
import "dotenv/config";
import {pool} from './connection.js'


const app = express()

app.listen(5698,()=>{
    console.log("SERVER IS RUNNING")
})