const db = require("../models");
const { Op } = require("sequelize");
const Validator = require("fastest-validator");

const { Attendance } = require("../models");
const { Member } = require("../models");

const v = new Validator();

const createAttendance = async (req, res) => {
  const schema = {
    member_id: "number|integer|positive|empty:false",
    status: "string|empty:false",
  };

  const data = {
    member_id: Number(req.body.member_id),
    status: req.body.status,
  };

  const validate = v.validate(data, schema);

  if (validate.length) {
    return res.status(400).json({
      status: false,
      message: validate[0].message,
    });
  }

  try {
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Jakarta",
    });

    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const memberExist = await Member.findByPk(data.member_id);

    if (!memberExist) {
      return res.status(404).json({
        status: false,
        message: "Member not found",
      });
    }

    const existing = await Attendance.findOne({
      where: {
        member_id: data.member_id,
        attendance_date: {
          [Op.between]: [start, end],
        },
      },
    });

    if (existing) {
      return res.status(400).json({
        status: false,
        message: "Member already attended today",
      });
    }

    const result = await Attendance.create({
      member_id: req.user.id,
      attendance_date: today,
      status: data.status,
    });

    return res.json({
      status: true,
      message: "Attendance created successfully",
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const getAllAttendance = async (req, res) => {
  const { search, sortField, sortBy } = req.query;

  let condition = {};

  if (search) {
    condition = {
      [Op.or]: [
        { status: { [Op.like]: `%${search}%` } },
        { attendance_date: { [Op.like]: `%${search}%` } },
      ],
    };
  }

  try {
    const data = await Attendance.findAll({
      where: condition,
      include: [
        {
          model: Member,
        },
      ],
      order: [[sortField || "id", sortBy || "ASC"]],
    });

    return res.json({
      status: true,
      message: "Success get all attendance",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const getAttendanceById = async (req, res) => {
  try {
    const data = await Attendance.findByPk(req.params.id, {
      include: [{ model: Member }],
    });

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "Attendance not found",
      });
    }

    return res.json({
      status: true,
      message: "Success get attendance",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const updateAttendance = async (req, res) => {
  try {
    const data = await Attendance.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "Attendance not found",
      });
    }

    await Attendance.update(req.body, {
      where: { id: req.params.id },
    });

    const updated = await Attendance.findByPk(req.params.id);

    return res.json({
      status: true,
      message: "Attendance updated successfully",
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const deleteAttendance = async (req, res) => {
  try {
    const data = await Attendance.findByPk(req.params.id);

    if (!data) {
      return res.status(404).json({
        status: false,
        message: "Attendance not found",
      });
    }

    await Attendance.destroy({
      where: { id: req.params.id },
    });

    return res.json({
      status: true,
      message: "Attendance deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

module.exports = {
  createAttendance,
  getAllAttendance,
  getAttendanceById,
  updateAttendance,
  deleteAttendance,
};
