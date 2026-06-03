const express = require("express");
const router = express.Router();

const {
  getBookBorrowDetail,
} = require("../controllers/bookborrowdetail.controller");

// DETAIL BOOK BORROW
router.get("/:id", getBookBorrowDetail);

module.exports = router;