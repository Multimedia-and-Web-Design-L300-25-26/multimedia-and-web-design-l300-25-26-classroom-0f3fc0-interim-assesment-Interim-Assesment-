const Crypto = require("../models/Crypto");

const getAllCryptos = async () => {
  return Crypto.find().sort({ createdAt: -1 });
};

const getTopGainers = async () => {
  return Crypto.find().sort({ change24h: -1 });
};

const getNewListings = async () => {
  return Crypto.find().sort({ listedAt: -1 });
};

const createCrypto = async ({ name, symbol, price, image, change24h }) => {
  if (!name || !symbol || price === undefined || !image || change24h === undefined) {
    const err = new Error("name, symbol, price, image and change24h are required");
    err.status = 400;
    throw err;
  }

  const existingCrypto = await Crypto.findOne({ symbol: symbol.toUpperCase() });
  if (existingCrypto) {
    const err = new Error("A cryptocurrency with this symbol already exists");
    err.status = 409;
    throw err;
  }

  const crypto = await Crypto.create({
    name,
    symbol: symbol.toUpperCase(),
    price,
    image,
    change24h,
  });

  return crypto;
};

module.exports = { getAllCryptos, getTopGainers, getNewListings, createCrypto };
