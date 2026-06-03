const { BookBorrow, Member, BookBorrowDetail, Book } = require("../models");
const { response } = require("../helpers/response.formatter");

const getBookBorrowDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await BookBorrow.findByPk(id, {
      include: [
        {
          model: Member,
          attributes: ["id", "name", "class_name", "phone"],
        },
        {
          model: BookBorrowDetail,
          include: [
            {
              model: Book,
              attributes: ["id", "title", "author", "cover"],
            },
          ],
        },
      ],
    });

    if (!data) {
      return res
        .status(404)
        .json(response(404, "book borrow not found"));
    }

    return res
      .status(200)
      .json(response(200, "success", data));
  } catch (err) {
    return res
      .status(500)
      .json(response(500, "server error", err.message));
  }
};

module.exports = {
  getBookBorrowDetail,
};