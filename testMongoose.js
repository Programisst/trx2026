const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2026');

const Trx = mongoose.model('Trx', { name: String });

const truck = new Trx({ name: 'Мой первый TRX' });
truck.save()
  .then(() => console.log('Рррр! V8 запущен'))
  .finally(() => mongoose.disconnect());
