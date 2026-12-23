var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.cookie('greeting', 'Hi from TRX!!!').render('index', { title: 'Express' });
});

module.exports = router;
