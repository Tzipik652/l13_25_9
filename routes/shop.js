const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json(shop_ar);
});

router.get("/SINGLE/:index", (req, res) => {
  let index = req.params.index;
  if (!shop_ar[index]) {
    return res.json({ msg: `shop not found! enter 0-7` });
  }
  res.json({ msg: `single shop: ${index}` });
});

router.get("/search/", (req, res) => {
  let searchQc = req.query.cat.toLocaleLowerCase();
  let searchQn = req.query.name.toLocaleLowerCase();
  let temp_ar = shop_ar.filter((item) => {
    return (
      item.cat.toLowerCase().includes(searchQc) ||
      item.name.toLowerCase().includes(searchQn)
    );
  });
  res.json(temp_ar);
});

router.get("/price/", (req, res) => {
  let min = req.query.min || 0;
  let max = req.query.max || Number.MAX_SAFE_INTEGER;
  let temp_ar = shop_ar.filter((item) => {
    return (
      Number(item.price) > Number(min) &&
      Number(item.price) < Number(max)
    );
  });
  if (temp_ar.length === 0) {
    return res.json({ msg: "No items found in the given price range." });
  }
  res.json(temp_ar);
});


module.exports = router;


let shop_ar = [
  {
  "id": "1",
  "cat": "food",
  "name": "Milk",
  "price": "6",
  "image": "https://cdn.pixabay.com/photo/2017/07/05/15/41/milk-2474993_150.jpg"
  },
  {
  "id": "2",
  "cat": "food",
  "name": "Bread",
  "price": "8",
  "image": "https://cdn.pixabay.com/photo/2014/07/22/09/59/bread-399286_150.jpg"
  },
  {
  "id": "4",
  "cat": "food",
  "name": "Eggs",
  "price": "12",
  "image": "https://cdn.pixabay.com/photo/2015/09/17/17/19/egg-944495_150.jpg"
  },
  {
  "id": "3",
  "cat": "clothing",
  "name": "Coat",
  "price": "120",
  "image": "https://cdn.pixabay.com/photo/2015/05/29/19/19/person-789663_150.jpg"
  },
  {
  "id": "5",
  "cat": "clothing",
  "name": "Dress",
  "price": "4000",
  "image": "https://cdn.pixabay.com/photo/2016/06/29/04/17/wedding-dresses-1485984_150.jpg"
  },
  {
  "id": "6",
  "cat": "clothing",
  "name": "Shirt",
  "price": "70",
  "image": "https://cdn.pixabay.com/photo/2014/08/05/10/31/waiting-410328_150.jpg"
  },
  {
  "id": "7",
  "cat": "animals",
  "name": "Dog food",
  "price": "70",
  "image": "https://cdn.pixabay.com/photo/2017/04/07/10/53/dog-2210717_150.jpg"
  },
  {
  "id": "8",
  "cat": "animals",
  "name": "Cat toy",
  "price": "50",
  "image": "https://cdn.pixabay.com/photo/2018/07/21/09/17/cat-3552143_150.jpg"
  }
  ]