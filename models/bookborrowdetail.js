"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class BookBorrowDetail extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      BookBorrowDetail.belongsTo(models.BookBorrow, {
        foreignKey: "borrow_id",
      });

      BookBorrowDetail.belongsTo(models.Book, {
        foreignKey: "book_id",
      });
    }
  }
  BookBorrowDetail.init(
    {
      borrow_id: DataTypes.INTEGER,
      book_id: DataTypes.INTEGER,
      quantity: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "BookBorrowDetail",
    },
  );
  return BookBorrowDetail;
};
