const Validator = require("fastest-validator");

const v = new Validator();

const { response } = require("../helpers/response.formatter");

const { Member } = require("../models");

const { Op } = require("sequelize");
const createMember = async (req, res) => {
  console.log(req.body);
  try {
    const { name, class_name, phone, address } = req.body;

    const schema = {
      name: {
        type: "string",
        min: 3,
      },
      class_name: {
        type: "string",
        min: 1,
      },
      phone: {
        type: "string",
        min: 10,
      },
      address: {
        type: "string",
        min: 5,
      },
    };

    const data = {
      name,
      class_name,
      phone,
      address,
    };

    const validate = v.validate(data, schema);

    if (validate.length > 0) {
      return res.status(400).json(response(400, "validation error", validate));
    }

    const createData = await Member.create(data);
    
    return res.status(201).json(response(201, "created", createData));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const getMembers = async (req, res) => {
  try {
    const { name, sortField, sortBy } = req.query;

    const members = await Member.findAll({
      where: name
        ? {
            name: {
              [Op.like]: `%${name}%`,
            },
          }
        : {},
      order: sortField && sortBy ? [[sortField, sortBy]] : [],
    });

    return res.status(200).json(response(200, "success", members));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const detailMember = async (req, res) => {
  try {
    const { id } = req.params;

    const detailData = await Member.findByPk(id);

    if (!detailData) {
      return res.status(404).json(response(404, "member not found"));
    }

    return res.status(200).json(response(200, "success", detailData));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const updateMember = async (req, res) => {
  try {
    const { id } = req.params;

    const { name, class_name, phone, address } = req.body;

    const schema = {
      name: {
        type: "string",
        min: 3,
      },
      class_name: {
        type: "string",
        min: 1,
      },
      phone: {
        type: "string",
        min: 10,
      },
      address: {
        type: "string",
        min: 5,
      },
    };

    const data = {
      name,
      class_name,
      phone,
      address,
    };

    const validate = v.validate(data, schema);

    if (validate.length > 0) {
      return res.status(400).json(response(400, "validation error", validate));
    }

    const memberBefore = await Member.findByPk(id);

    if (!memberBefore) {
      return res.status(404).json(response(404, "member not found"));
    }

    await Member.update(data, {
      where: {
        id,
      },
    });

    const updatedMember = await Member.findByPk(id);

    return res.status(200).json(response(200, "updated", updatedMember));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const deleteMember = async (req, res) => {
  try {
    const { id } = req.params;

    const memberBefore = await Member.findByPk(id);

    if (!memberBefore) {
      return res.status(404).json(response(404, "member not found"));
    }

    await Member.destroy({
      where: {
        id,
      },
    });

    return res.status(200).json(response(200, "deleted"));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

module.exports = {
  createMember,
  getMembers,
  detailMember,
  updateMember,
  deleteMember,
};
