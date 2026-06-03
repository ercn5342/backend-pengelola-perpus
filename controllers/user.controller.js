const { User } = require("../models");
const { Op } = require("sequelize");
const Validator = require("fastest-validator");
const { response } = require("../helpers/response.formatter");
const v = new Validator();

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");
const { auth_secret } = require("../config/base_config");

const createUser = async (req, res) => {
  const data = {
    name: req.body.name,
    email: req.body.email,
    password: req.body.password,
    role: req.body.role,
  };

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = await User.create({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    role: data.role,
  });

  return res.json({
    status: true,
    message: "User created",
    data: user,
  });
};

const getAllUser = async (req, res) => {
  const { search, sortField, sortBy } = req.query;

  let condition = {};

  if (search) {
    condition = {
      [Op.or]: [
        { name: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
      ],
    };
  }

  try {
    const data = await User.findAll({
      where: condition,
      order: [[sortField || "id", sortBy || "ASC"]],
    });

    return res.json({
      status: true,
      message: "Success get all user",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// GET BY ID
const getUserById = async (req, res) => {
  try {
    const data = await User.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    return res.json({
      status: true,
      message: "Success get user",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const data = await User.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    await User.update(req.body, {
      where: { id: req.params.id },
    });

    const updated = await User.findByPk(req.params.id);

    return res.json({
      status: true,
      message: "User updated successfully",
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const data = await User.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    await User.destroy({
      where: { id: req.params.id },
    });

    return res.json({
      status: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  try {
    const schema = {
      email: "string|empty:false",
      password: "string|empty:false",
    };

    const data = {
      email: req.body.email,
      password: req.body.password,
    };

    const validate = v.validate(data, schema);

    if (validate.length > 0) {
      return res.status(400).json(response(400, "validation error", validate));
    }

    const user = await User.findOne({
      where: { email: data.email },
    });

    if (!user) {
      return res.status(400).json(response(400, "error", "email not found"));
    }

    const passwordCheck = await bcrypt.compare(data.password, user.password);

    if (!passwordCheck) {
      return res.status(400).json(response(400, "error", "password incorrect"));
    }

    const token = jwt.sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role, // 🔥 PENTING UNTUK ADMIN/MEMBER
      },
      auth_secret,
      { expiresIn: "1d" },
    );

    const formatOutput = {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      token,
    };

    return res.status(200).json(response(200, "login success", formatOutput));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

module.exports = {
  createUser,
  getAllUser,
  getUserById,
  updateUser,
  deleteUser,
  loginUser,
};
