const express = require("express");
const { forwardRequest } = require("../proxy");

const router = express.Router();

router.use((req, res) =>
  forwardRequest(req, res, "http://localhost:3002")
);

module.exports = router;
