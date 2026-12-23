var express = require('express');
var router = express.Router();
var Trx = require('../models/trx').Trx;

/* GET trx listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с trx');
});

/* Страница модели TRX */
router.get("/:nick", async function(req, res, next) {
  var trxs = await Trx.find({ nick: req.params.nick });
  console.log(trxs)
  if (!trxs.length) return next(new Error("Нет такой версии RAM TRX"))
  var trx = trxs[0];
  res.render('trx', {
    title: trx.title,
    picture: trx.avatar,
    desc: trx.desc
  })
});

module.exports = router;
