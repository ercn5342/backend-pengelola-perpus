"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Member extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Member.hasMany(models.BookBorrow, {
        foreignKey: "member_id",
      });

      Member.hasMany(models.Attendance, {
        foreignKey: "member_id",
      });
    }
  }
  Member.init(
    {
      name: DataTypes.STRING,
      class_name: DataTypes.STRING,
      phone: DataTypes.STRING,
      address: DataTypes.TEXT,
    },
    {
      sequelize,
      modelName: "Member",
    },
  );
  return Member;
};
