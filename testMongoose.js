const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

var schema = mongoose.Schema({ name: String })

schema.methods.roar = function() {
  console.log(this.name + " сказал: Рррр!")
}

const Trx = mongoose.model('Trx', schema);

const truck = new Trx({ name: 'Мой первый TRX' });
truck.save()
  .then(() => truck.roar())
  .finally(() => mongoose.disconnect());
