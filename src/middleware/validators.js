// src/middleware/validators.js

import { sendError } from "../utils/sendError.js"
import { config } from "../config.js"

const api_key = config.api_key

export function validateAPIKey(req, res, next) {
  const apiKey = req.headers['x-api-key']
  const api_key = config.api_key
  if (!apiKey || apiKey !== api_key) {
    return res.status(401).json({ message: 'Not authorized.' })
  }
  next()
}

export function requireBody(req, res, next) {

  if (!req.body || Object.keys(req.body).length === 0) {
    return next(sendError(
      400,
      "Request body is required",
      "MISSING_BODY"
    ))
  }
  next()
}

export function validateId(req, res, next) {
  const id = req.params.id

  const uuidV4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

  if (!uuidV4Regex.test(id)) {
    return next(sendError(
      422,
      `'id', invalid format`,
      "INVALID_ID",
      { field: "id", value: id }
    ))
  }

  next()
}

export function validateMealBody(req, res, next) {

  const { meal_name, guest_name, serves, dish_type } = req.body

  const missing = []
  if (!meal_name) missing.push("meal_name")
  if (!guest_name) missing.push("guest_name")
  if (!serves) missing.push("serves")
  if (!dish_type) missing.push("dish_type")

  if (missing.length > 0) {
    return next(sendError(
      422,
      "Missing required fields",
      "VALIDATION_ERROR",
      { missing }
    ))
  }

  next()
}

export function validateBeverageBody(req, res, next) {

  const { beverage_name, guest_name, serves } = req.body

  const missing = []
  if (!beverage_name) missing.push("beverage_name")
  if (!guest_name) missing.push("guest_name")
  if (!serves) missing.push("serves")

  if (missing.length > 0) {
    return next(sendError(
      422,
      "Missing required fields",
      "VALIDATION_ERROR",
      { missing }
    ))
  }

  next()
}

export function validateUtensilBody(req, res, next) {

  const { utensil_name, guest_name, serves } = req.body

  const missing = []
  if (!utensil_name) missing.push("utensil_name")
  if (!guest_name) missing.push("guest_name")
  if (!serves) missing.push("serves")

  if (missing.length > 0) {
    return next(sendError(
      422,
      "Missing required fields",
      "VALIDATION_ERROR",
      { missing }
    ))
  }

  next()
}

export function validateAllowedFields(req, res, next) {

  // required fields
  const allowedFields = [
    "imdb_id",
    "title",
    "year",
    "runtime",
    "rating",
    "poster",
    "genres"
  ]
  const incomingFields = Object.keys(req.body)

  // check for extra fields
  const extraFields = incomingFields.filter(field => !allowedFields.includes(field))

  if (extraFields.length > 0) {
    return next(sendError(
      422,
      "Unexpected fields provided",
      "EXTRA_FIELDS",
      { extra: extraFields }
    ))
  }

  next()
}

// const allowedFields = ["imdb_id", "title", "year", "runtime", "rating", "poster", "genres"]
// function pickAllowedFields(body) {
//   const clean = {}
//   for (const key of allowedFields) {
//     if (body[key] !== undefined) {
//       clean[key] = body[key]
//     }
//   }
//   return clean
// }

// export function requireField(fieldName) {
//   return function (req, res, next) {
//     if (req.body[fieldName] === undefined) {
//       return next(
//         sendError(
//           422,
//           `'${fieldName}' is required`,
//           "MISSING_FIELD",
//           { field: fieldName }
//         )
//       )
//     }
//     next()
//   }
// }