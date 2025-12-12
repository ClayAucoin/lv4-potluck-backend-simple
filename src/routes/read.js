// src/routes/read.js

import express from "express"
import { sendError } from "../utils/sendError.js"
import supabase from "../utils/supabase.js"
import { validateAPIKey } from "../middleware/validators.js"

const router = express.Router()

// get all potluck_ item
router.get("/", async (req, res, next) => {
  const item = req.query.item

  const { data, error } = await supabase
    .from(`potluck_${item}`)
    .select()

  let records = 0
  if (!data || error) {
    return next(sendError(
      500,
      "Failed to read data",
      "READ_ERROR",
      { underlying: error.message }
    ))
  } else {
    records = data.length
    console.log(`GET /${item} ${records} ${item}`)
  }

  if (records === 0) {
    return res.status(404).json({
      ok: true,
      message: "No meals found",
      data: data
    })
  }

  res.status(200).json({
    ok: true,
    records: records,
    data: data
  })
})

export default router