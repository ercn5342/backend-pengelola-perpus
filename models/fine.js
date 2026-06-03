"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Fine extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Fine.belongsTo(models.BookBorrow, {
        foreignKey: "borrow_id",
      });
    }
  }
  Fine.init(
    {
      borrow_id: DataTypes.INTEGER,
      late_days: DataTypes.INTEGER,
      amount: DataTypes.INTEGER,
      is_paid: DataTypes.BOOLEAN,
      paid_at: DataTypes.DATE,
    },
    {
      sequelize,
      modelName: "Fine",
    },
  );
  return Fine;
};
