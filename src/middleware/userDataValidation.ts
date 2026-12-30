import type { Request, Response, NextFunction } from "express"
import type { userdataTypes } from "../controllers/addusers.js"


export const validateUserData = (req: Request, res: Response, next: NextFunction): void => {
    const { name, age, gender, email, phone } = req.body as userdataTypes

    if (!name || typeof name !== "string") {
        res.status(400).json({ error: "Name is required and must be a string" })
        return
    }

    if (!age || typeof age !== "number" || !Number.isInteger(age) || age <= 0) {
        res.status(400).json({ error: "Age is required and must be a positive integer" })
        return
    }

    if (!gender || typeof gender !== "string") {
        res.status(400).json({ error: "Gender is required and must be a string" })
        return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email || typeof email !== "string" || !emailRegex.test(email)) {
        res.status(400).json({ error: "Valid email is required" })
        return
    }

    if (!phone || typeof phone !== "string") {
        res.status(400).json({ error: "Phone is required and must be a string" })
        return
    }
    console.log("pass")
    next()
}
