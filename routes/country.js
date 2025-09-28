const express = require("express");
const {CountryModel} = require("../models/countryModel");
const router = express.Router();

router.get("/", async(req, res) => {
  let data = await CountryModel.find({});
  res.json(data);
});
router.post("/", async(req, res) => {
  // TODO ולידציה שהמידע תקין

  let country = new CountryModel(req.body);
  await country.save();
  res.json(country);
});


module.exports = router;

