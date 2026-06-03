const jwt = require("jsonwebtoken");
const { auth_secret } = require("../config/base_config");
const { response } = require("../helpers/response.formatter");
module.exports = {
  verifyToken: async (req, res, next) => {
    const authHeader = req.header("Authorization");

    if (!authHeader) {
      return res.status(401).json(response(401, "unauthorized"));
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    try {
      const dataUser = jwt.verify(token, auth_secret);
      req.user = dataUser;
      next();
    } catch (err) {
      return res.status(401).json(response(401, "unauthorized"));
    }
  },
};