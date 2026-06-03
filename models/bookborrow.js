"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class BookBorrow extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here

      BookBorrow.hasMany(models.BookBorrowDetail, {
        foreignKey: "borrow_id",
      });

      BookBorrow.hasOne(models.Fine, {
        foreignKey: "borrow_id",
      });

      BookBorrow.belongsTo(models.Member, {
        foreignKey: "member_id",
      });
    }
  }
  BookBorrow.init(
    {
      member_id: DataTypes.INTEGER,
      borrow_date: DataTypes.DATE,
      due_date: DataTypes.DATE,
      return_date: DataTypes.DATE,
      status: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "BookBorrow",
    },
  );
  return BookBorrow;
};
