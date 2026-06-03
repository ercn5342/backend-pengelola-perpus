const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  createBookBorrow,
  getBorrowBooks,
  returnBook
} = require("../controllers/bookborrow.controller");

router.get("/get", getBorrowBooks);
router.post("/create", upload.none(), createBookBorrow);
router.put("/:id/return", upload.none(), returnBook);


module.exports = router;
