var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница TRX Launch Edition */
router.get('/launch', function(req, res, next) {
  res.render('trx', {
    title: "TRX Launch Edition",
    picture: "/images/launch.jpg",
    desc: "Первая серия RAM 1500 TRX 2021 модельного года, выпущенная ограниченным тиражом. Под капотом — 6,2-литровый HEMI V8 с компрессором мощностью 702 л.с. Адаптивные амортизаторы Bilstein Black Hawk e2 и 35-дюймовые внедорожные шины."
  });
});

/* Страница TRX Lunar Edition */
router.get('/lunar', function(req, res, next) {
  res.render('trx', {
    title: "TRX Lunar Edition",
    picture: "/images/lunar.jpg",
    desc: "Специальная серия 2023 года, вдохновлённая луноходами. Отличается особой цветовой схемой и фирменными деталями в салоне. Сохраняет всю технику TRX: ход подвески около 33 см спереди и 35 см сзади, разгон до 100 км/ч примерно за 4,5 секунды."
  });
});

/* Страница TRX Final Edition */
router.get('/final', function(req, res, next) {
  res.render('trx', {
    title: "TRX Final Edition",
    picture: "/images/final.jpg",
    desc: "Прощальная серия 2024 года, которой завершился выпуск RAM 1500 TRX. Тираж ограничен 4 000 экземпляров. Это последний пикап линейки с компрессорным V8 мощностью 702 л.с."
  });
});

module.exports = router;
