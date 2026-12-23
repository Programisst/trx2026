var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница TRX Launch Edition */
router.get('/launch', function(req, res, next) {
  res.send("<h1>Страница Launch Edition</h1>")
});

/* Страница TRX Lunar Edition */
router.get('/lunar', function(req, res, next) {
  res.send("<h1>Страница Lunar Edition</h1>")
});

/* Страница TRX Final Edition */
router.get('/final', function(req, res, next) {
  res.send("<h1>Страница Final Edition</h1>")
});

module.exports = router;
