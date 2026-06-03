const { Op } = require("sequelize");
const Validator = require("fastest-validator");

const { response } = require("../helpers/response.formatter");
const { BookBorrow } = require("../models");
const { BookBorrowDetail } = require("../models");
const { Book } = require("../models");
const { Member } = require("../models");
const { Fine } = require("../models");

const v = new Validator();

const createBookBorrow = async (req, res) => {
  const schema = {
    member_id: "number|integer|positive|empty:false",
    books: "array|empty:false",
    due_date: "string|empty:false",
  };

  const data = {
    member_id: Number(req.body.member_id),
    books: req.body.books,
    due_date: req.body.due_date,
  };

  const validate = v.validate(data, schema);

  if (validate.length) {
    return res.status(400).json({
      status: false,
      message: validate[0].message,
    });
  }

  try {
    const member = await Member.findByPk(data.member_id);

    if (!member) {
      return res.status(404).json({
        status: false,
        message: "Member not found",
      });
    }

    const borrow = await BookBorrow.create({
      member_id: data.member_id,
      borrow_date: new Date(),
      due_date: data.due_date,
      status: "borrowed",
    });

    for (let item of data.books) {
      const book = await Book.findByPk(item.book_id);

      if (!item.book_id || !item.quantity) {
        return res.status(400).json({
          status: false,
          message: "book_id and quantity are required",
        });
      }

      if (item.quantity < 1) {
        return res.status(400).json({
          status: false,
          message: "quantity must be at least 1",
        });
      }

      if (!book) {
        return res.status(404).json({
          status: false,
          message: `Book ID ${item.book_id} not found`,
        });
      }

      if (item.quantity > 1) {
        return res.status(400).json({
          status: false,
          message: "Only 1 copy per book can be borrowed",
        });
      }

      if (book.stock < item.quantity) {
        return res.status(400).json({
          status: false,
          message: `Stock not enough for ${book.title}`,
        });
      }

      await Book.update(
        { stock: book.stock - item.quantity },
        { where: { id: item.book_id } },
      );

      await BookBorrowDetail.create({
        borrow_id: borrow.id,
        book_id: item.book_id,
        quantity: item.quantity,
      });
    }

    return res.status(200).json(response(200, "created"));
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const returnBook = async (req, res) => {
  try {
    const { id } = req.params;

    const borrow = await BookBorrow.findByPk(id);

    if (!borrow) {
      return res.status(404).json(response(404, "borrow not found"));
    }

    if (borrow.status === "returned") {
      return res.status(400).json(response(400, "book already returned"));
    }

    const returnDate = new Date();
    const dueDate = new Date(borrow.due_date);

    let fineAmount = 0;

    // hitung selisih hari
    if (returnDate > dueDate) {
      const diffTime = returnDate - dueDate;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      fineAmount = diffDays * 5000;
    }

    await BookBorrow.update(
      {
        status: "returned",
        return_date: returnDate,
      },
      {
        where: { id },
      },
    );

    let fineData = null;

    if (fineAmount > 0) {
      fineData = await Fine.create({
        borrow_id: id,
        amount: fineAmount,
        paid_status: "unpaid",
      });
    }

    const updated = await BookBorrow.findByPk(id);

    const details = await BookBorrowDetail.findAll({
      where: {
        borrow_id: id,
      },
    });

    for (const detail of details) {
      const book = await Book.findByPk(detail.book_id);

      await Book.update(
        {
          stock: book.stock + detail.quantity,
        },
        {
          where: {
            id: detail.book_id,
          },
        },
      );
    }

    return res.status(200).json(
      response(200, "book returned", {
        borrow: updated,
        fine: fineData,
      }),
    );
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const getBorrowBooks = async (req, res) => {
  try {
    const { title, sortBy } = req.query;

    const books = await BookBorrow.findAll({
      where: title
        ? {
            title: {
              [Op.like]: `%${title}%`,
            },
          }
        : {},
      order: sortBy ? [["stock", sortBy]] : [],
    });

    return res.status(200).json(response(200, "success", books));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

module.exports = {
  createBookBorrow,
  getBorrowBooks,
  returnBook,
};
