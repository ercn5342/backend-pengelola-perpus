const { Fine, BookBorrow, Member } = require("../models");
const { response } = require("../helpers/response.formatter");

const getFines = async (req, res) => {
  try {
    const data = await Fine.findAll({
      include: [
        {
          model: BookBorrow,
          include: [
            {
              model: Member,
              attributes: ["id", "name", "class_name"],
            },
          ],
        },
      ],
    });

    return res.status(200).json(response(200, "success", data));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const getFineDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Fine.findByPk(id, {
      include: [
        {
          model: BookBorrow,
          include: [
            {
              model: Member,
            },
          ],
        },
      ],
    });

    if (!data) {
      return res.status(404).json(response(404, "fine not found"));
    }

    return res.status(200).json(response(200, "success", data));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const createFine = async (req, res) => {
  try {
    const { borrow_id, amount } = req.body;

    const borrow = await BookBorrow.findByPk(borrow_id);

    if (!borrow) {
      return res.status(404).json(response(404, "borrow not found"));
    }

    const data = await Fine.create({
      borrow_id,
      amount,
      paid_status: "unpaid",
    });

    return res.status(201).json(response(201, "fine created", data));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const payFine = async (req, res) => {
  try {
    const { id } = req.params;

    const fine = await Fine.findByPk(id);

    if (!fine) {
      return res.status(404).json(response(404, "fine not found"));
    }

    await Fine.update(
      {
        paid_status: "paid",
      },
      {
        where: { id },
      },
    );

    const updated = await Fine.findByPk(id);

    return res.status(200).json(response(200, "fine paid", updated));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const deleteFine = async (req, res) => {
  try {
    const { id } = req.params;

    const fine = await Fine.findByPk(id);

    if (!fine) {
      return res.status(404).json(response(404, "fine not found"));
    }

    await Fine.destroy({
      where: { id },
    });

    return res.status(200).json(response(200, "fine deleted"));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

module.exports = {
  getFines,
  getFineDetail,
  createFine,
  payFine,
  deleteFine,
};