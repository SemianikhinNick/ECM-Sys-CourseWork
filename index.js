require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const routes = require("./router/update.route");
app.use(express.json({ extended: true }));
//устанавливаем корс для безопасности
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*"); // update to match the domain you will make the request from
  res.header(
    "Access-Control-Allow-Headers",
    "Origin, X-Requested-With, Content-Type, Accept"
  );
  next();
});

app.use("/api", routes);

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "build")));
//устанавливаем порт
const PORT = process.env.PORT || 5000;
//подключаемся к базе данных
const start = async () => {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI,
      {}
    );
    app.listen(PORT, () => {
      //если успешно подключились, то появится следующее сообщение:
      console.log("Server has been launched...");
    });
  } catch (e) {
    console.log(e);
  }
};
start();
