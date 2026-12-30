import express from "express"
import "dotenv/config";
import {router} from './routes/addusers.js'


const app = express()
app.use(express.json())
app.use('/api',router)
app.listen(5698,()=>{
    console.log("SERVER IS RUNNING")
})