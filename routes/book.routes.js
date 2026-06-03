const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createBook,
  getBooks,
  detailBook,
  updateBook,
  deleteBook,
} = require("../controllers/book.controller");

router.get("/get", getBooks);
router.get("/:id", detailBook);
router.post("/create", upload.single("cover"), createBook);
router.put("/:id/update", upload.single("cover"), updateBook);
router.delete("/:id/destroy", deleteBook);

module.exports = router;
