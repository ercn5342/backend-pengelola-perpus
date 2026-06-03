const express = require("express");
const router = express.Router();
const upload = require("../middleware/upload");

const { loginUser } = require("../controllers/user.controller");

router.post("/login", upload.none(), loginUser);

module.exports = router;
