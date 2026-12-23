const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

var Trx = require('./models/trx.js').Trx

var trx = new Trx({
  title: "TRX Launch Edition",
  nick: "launch"
})

trx.save()
  .then(() => console.log('Сохранено'))
  .catch((err) => console.log(err.message))
  .finally(() => mongoose.disconnect());
