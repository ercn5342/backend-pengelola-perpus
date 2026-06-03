const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const {
  createMember,
  getMembers,
  detailMember,
  updateMember,
  deleteMember,
} = require("../controllers/member.controller");

router.post("/create", upload.none(), createMember);

router.get("/get", getMembers);

router.get("/:id", detailMember);

router.put("/:id/update", upload.none(), updateMember);

router.delete("/:id/destroy", deleteMember);

module.exports = router;
