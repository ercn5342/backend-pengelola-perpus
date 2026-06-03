const Validator = require("fastest-validator");

const v = new Validator();

const { response } = require("../helpers/response.formatter");

const { Book } = require("../models");

const { Op } = require("sequelize");

const path = require("path");

const fs = require("fs");

const createBook = async (req, res) => {
  try {
    const {
      title,
      author,
      publisher,
      category,
      isbn,
      publication_year,
      stock,
    } = req.body;

    const schema = {
      title: { type: "string", min: 3 },
      author: { type: "string", min: 3 },
      publisher: { type: "string", min: 3 },
      category: { type: "string", min: 3 },
      isbn: { type: "string", min: 3 },
      publication_year: {
        type: "number",
        integer: true,
        positive: true,
      },
      stock: {
        type: "number",
        integer: true,
        positive: true,
      },
    };

    const data = {
      title,
      author,
      publisher,
      category,
      isbn,
      publication_year: Number(publication_year),
      stock: Number(stock),
    };

    const validate = v.validate(data, schema);

    if (validate.length > 0) {
      return res.status(400).json(response(400, "validation error", validate));
    }

    const createData = await Book.create({
      ...data,
      cover: req.file ? req.file.filename : null,
    });

    return res.status(201).json(response(201, "created", createData));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const getBooks = async (req, res) => {
  try {
    const {
      search,
      sortField = "id",
      sortBy = "DESC",
      page = 1,
      limit = 10,
    } = req.query;

    const offset = (page - 1) * limit;

    const where = {};
    if (search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${search}%` } },
        { author: { [Op.like]: `%${search}%` } },
        { category: { [Op.like]: `%${search}%` } },
      ];
    }
    const data = await Book.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortField, sortBy]],
    });

    return res.status(200).json(
      response(200, "success", {
        data: data.rows,
        total: data.count,
        currentPage: parseInt(page),
        totalPages: Math.ceil(data.count / limit),
      }),
    );
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const detailBook = async (req, res) => {
  try {
    const { id } = req.params;

    const detailData = await Book.findByPk(id);

    if (!detailData) {
      return res.status(404).json(response(404, "book not found"));
    }

    return res.status(200).json(response(200, "success", detailData));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      title,
      author,
      publisher,
      category,
      isbn,
      publication_year,
      stock,
    } = req.body;

    const schema = {
      title: { type: "string", min: 3 },
      author: { type: "string", min: 3 },
      publisher: { type: "string", min: 3 },
      category: { type: "string", min: 3 },
      isbn: { type: "string", min: 3 },
      publication_year: {
        type: "number",
        integer: true,
        positive: true,
      },
      stock: {
        type: "number",
        integer: true,
        positive: true,
      },
    };

    const data = {
      title,
      author,
      publisher,
      category,
      isbn,
      publication_year: Number(publication_year),
      stock: Number(stock),
    };

    const validate = v.validate(data, schema);

    if (validate.length > 0) {
      return res.status(400).json(response(400, "validation error", validate));
    }

    const bookBefore = await Book.findByPk(id);

    if (!bookBefore) {
      return res.status(404).json(response(404, "book not found"));
    }

    let coverName = bookBefore.cover;

    if (req.file) {
      const fileLocation = path.join(__dirname, "../uploads/covers", coverName);

      if (fs.existsSync(fileLocation)) {
        fs.unlinkSync(fileLocation);
      }

      coverName = req.file.filename;
    }

    await Book.update(
      {
        ...data,
        cover: coverName,
      },
      {
        where: {
          id,
        },
      },
    );

    const updatedBook = await Book.findByPk(id);

    return res.status(200).json(response(200, "updated", updatedBook));
  } catch (err) {
    return res.status(500).json(response(500, "server error", err.message));
  }
};

const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    const bookBefore = await Book.findByPk(id);

    if (!bookBefore) {
      return res.status(404).json(response(404, "book not found"));
    }

    if (bookBefore.cover) {
      const fileLocation = path.join(
        __dirname,
        "../uploads/covers",
        bookBefore.cover,
      );

      if (fs.existsSync(fileLocation)) {
        fs.unlinkSync(fileLocation);
      }
    }

    await Book.destroy({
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
  createBook,
  getBooks,
  detailBook,
  updateBook,
  deleteBook,
};
