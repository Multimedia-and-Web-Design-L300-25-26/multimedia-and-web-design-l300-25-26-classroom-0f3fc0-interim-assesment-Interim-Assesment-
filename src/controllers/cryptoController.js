const cryptoService = require("../services/cryptoService");

const getAllCryptos = async (req, res, next) => {
  try {
    const cryptos = await cryptoService.getAllCryptos();
    return res.status(200).json(cryptos);
  } catch (error) {
    return next(error);
  }
};

const getTopGainers = async (req, res, next) => {
  try {
    const cryptos = await cryptoService.getTopGainers();
    return res.status(200).json(cryptos);
  } catch (error) {
    return next(error);
  }
};

const getNewListings = async (req, res, next) => {
  try {
    const cryptos = await cryptoService.getNewListings();
    return res.status(200).json(cryptos);
  } catch (error) {
    return next(error);
  }
};

const createCrypto = async (req, res, next) => {
  try {
    const crypto = await cryptoService.createCrypto(req.body);
    return res.status(201).json({ message: "Cryptocurrency created successfully", crypto });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getAllCryptos,
  getTopGainers,
  getNewListings,
  createCrypto,
};
