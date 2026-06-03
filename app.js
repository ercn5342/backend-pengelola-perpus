const express = require("express");
const app = express();
const port = 3000;

const db = require("./models");
const bookRoutes = require("./routes/book.routes");
const memberRoutes = require("./routes/member.routes");
const attendanceRoutes = require("./routes/attendance.routes");
const bookBorrowRoutes = require("./routes/bookBorrow.routes");
const userRoutes = require("./routes/user.routes");
const authRoutes = require("./routes/auth.routes");
const borrowDetailRoutes = require("./routes/bookborrowdetail.routes");
const fineRoutes = require("./routes/fine.routes");
const { verifyToken } = require("./middleware/auth");
const cors = require("cors");

db.sequelize
  .authenticate()
  .then(() => console.log("Connected!"))
  .catch((err) => console.error(err));

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
//login
app.use("/", authRoutes);

app.use("/user", userRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/books", verifyToken, bookRoutes);
app.use("/members", verifyToken, memberRoutes);
app.use("/attendance", verifyToken, attendanceRoutes);
app.use("/bookborrow", verifyToken, bookBorrowRoutes);
app.use("/borrowdetail", verifyToken, borrowDetailRoutes);
app.use("/fines", verifyToken, fineRoutes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
