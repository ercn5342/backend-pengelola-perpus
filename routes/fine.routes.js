const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const {
  getFines,
  getFineDetail,
  payFine,
  deleteFine,
} = require("../controllers/fine.controller");

router.get("/get", getFines);
router.get("/:id", getFineDetail);
router.put("/:id/pay", upload.none(), payFine);
router.delete("/:id/destroy", deleteFine);

module.exports = router;