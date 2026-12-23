const { body } = require("express-validator");

const createPortfolioRules = [
  body("title")
    .notEmpty()
    .withMessage("Portfolio title is required")
    .isString()
    .withMessage("Title must be a string")
    .trim(),
  body("category")
    .optional({ values: "null" })
    .isString()
    .withMessage("Category must be a string")
    .trim(),
  body("shortDescription")
    .optional({ values: "null" })
    .isString()
    .withMessage("Short description must be a string")
    .trim(),
  body("description")
    .optional({ values: "null" })
    .isString()
    .withMessage("Description must be a string")
    .trim(),
  body("builtUpArea")
    .optional()
    .isString()
    .withMessage("Built-up area must be a string")
    .trim(),
  body("thumbnail")
    .optional({ values: "null" })
    .isString()
    .withMessage("Thumbnail must be a string")
    .trim(),
  body("images")
    .optional({ values: "null" })
    .isArray()
    .withMessage("Images must be an array of string URLs"),
  body("clientName")
    .optional({ values: "null" })
    .isString()
    .withMessage("Client name must be a string")
    .trim(),
  body("projectUrl")
    .optional({ values: "null" })
    .isString()
    .withMessage("Project URL must be a string")
    .trim(),
  body("technologies")
    .optional({ values: "null" })
    .isArray()
    .withMessage("Technologies must be an array of strings"),
  body("featured")
    .optional({ values: "null" })
    .isBoolean()
    .withMessage("Featured must be a boolean"),
  body("isPublished")
    .optional({ values: "null" })
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
  body("displayOrder")
    .optional({ values: "null" })
    .isNumeric()
    .withMessage("Display order must be a number")
];

const updatePortfolioRules = [
  body("title")
    .optional()
    .isString()
    .withMessage("Title must be a string")
    .trim(),
  body("category")
    .optional({ values: "null" })
    .isString()
    .withMessage("Category must be a string")
    .trim(),
  body("shortDescription")
    .optional({ values: "null" })
    .isString()
    .withMessage("Short description must be a string")
    .trim(),
  body("description")
    .optional({ values: "null" })
    .isString()
    .withMessage("Description must be a string")
    .trim(),
  body("builtUpArea")
    .optional()
    .isString()
    .withMessage("Built-up area must be a string")
    .trim(),
  body("thumbnail")
    .optional({ values: "null" })
    .isString()
    .withMessage("Thumbnail must be a string")
    .trim(),
  body("images")
    .optional({ values: "null" })
    .isArray()
    .withMessage("Images must be an array of string URLs"),
  body("clientName")
    .optional({ values: "null" })
    .isString()
    .withMessage("Client name must be a string")
    .trim(),
  body("projectUrl")
    .optional({ values: "null" })
    .isString()
    .withMessage("Project URL must be a string")
    .trim(),
  body("technologies")
    .optional({ values: "null" })
    .isArray()
    .withMessage("Technologies must be an array of strings"),
  body("featured")
    .optional({ values: "null" })
    .isBoolean()
    .withMessage("Featured must be a boolean"),
  body("isPublished")
    .optional({ values: "null" })
    .isBoolean()
    .withMessage("isPublished must be a boolean"),
  body("displayOrder")
    .optional({ values: "null" })
    .isNumeric()
    .withMessage("Display order must be a number")
];

module.exports = {
  createPortfolioRules,
  updatePortfolioRules
};
