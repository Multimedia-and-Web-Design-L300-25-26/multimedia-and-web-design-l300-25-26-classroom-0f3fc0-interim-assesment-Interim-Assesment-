const express = require("express");
const {
  getAllCryptos,
  getTopGainers,
  getNewListings,
  createCrypto,
} = require("../controllers/cryptoController");

const router = express.Router();

router.get("/", getAllCryptos);
router.get("/gainers", getTopGainers);
router.get("/new", getNewListings);
router.post("/", createCrypto);

module.exports = router;
