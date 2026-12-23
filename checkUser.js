var mongoose = require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/trx2026")
var User = require("./models/user.js").User

var first_user = new User({
  username: "Driver",
  password: "qwerty"
})

first_user.save()
  .then(() => console.log("Пользователь создан"))
  .catch((err) => console.log(err.message))
  .finally(() => mongoose.disconnect());
