// src/routes/add.js

import express from "express"
import { sendError } from "../utils/sendError.js"
import { requireBody, validateAllowedFields, validateMealBody } from "../middleware/validators.js"
import supabase from "../utils/supabase.js"

const router = express.Router()

// add item
router.post("/",
  requireBody,
  validateMealBody,
  async (req, res, next) => {
    const newItem = req.body

    const { data, error } = await supabase
      .from("potluck_meals")
      .insert(newItem)
      .select()
      .maybeSingle()

    console.log("POST /meals", data)

    if (error) {
      return next(sendError(
        500,
        "Failed to add item",
        "INSERT_ERROR",
        { underlying: error.message }
      ))
    }

    res.status(201).json({
      ok: true,
      records: 1,
      message: "Meal added successfully",
      data: data
    })
  })

export default router