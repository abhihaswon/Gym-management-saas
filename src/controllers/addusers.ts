import {pool} from "../connection.js"
import type {Request,Response} from "express"

export interface userdataTypes {
    name:string,
    age:number,
    gender:string,
    email:string,
    phone:string,
}

export const userDataAdd = async(req:Request,res:Response)=>{
    const {name,age,gender,phone,email} = req.body as userdataTypes
    try{
        const userDataadded = await pool.query('INSERT INTO gymusers (name,age,gender,phone,email) VALUES($1,$2,$3,$4,$5)',
                    [name,age,gender,phone,email]
        )
        if(userDataadded.rowCount !== 0) return res.status(201).send("Added")
    }
    catch(error:any){
        console.error(error)
        if(error.code == "23505") {return res.status(409).send("User already exists")}
        else {res.status(500).send("Internal server error")}
    }
    
}