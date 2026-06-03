const express = require("express");
const router = express.Router();

const {
  createUser,
  getAllUser,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/user.controller");

router.post("/create", createUser);

router.get("/get", getAllUser);


router.get("/:id", getUserById);

router.put("/:id/update", updateUser);

router.delete("/:id/destroy", deleteUser);

module.exports = router;
